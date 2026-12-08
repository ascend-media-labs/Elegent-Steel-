// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

function laragonMysqlApiPlugin(): Plugin {
  return {
    name: "laragon-mysql-api",
    configureServer(server) {
      // Auto-create/sync database tables & columns on dev server startup
      void server
        .ssrLoadModule("/src/server/mysql.ts")
        .then((mod) => (mod as { getDb: () => Promise<unknown> }).getDb())
        .catch((err) => {
          console.warn("[Laragon MySQL] Startup schema sync skipped:", err);
        });

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api/")) return next();
        try {
          const mod = await server.ssrLoadModule("/src/server/apiMiddleware.ts");
          await (
            mod as {
              handleApiRequest: (req: IncomingMessage, res: ServerResponse) => Promise<void>;
            }
          ).handleApiRequest(req, res);
        } catch (err) {
          console.error("[Laragon MySQL API]", err);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : "API middleware error",
            }),
          );
        }
      });
    },
  };
}

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [laragonMysqlApiPlugin()],
  },
});

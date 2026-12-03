## Project architecture

- Use TanStack Start file-based routes and shared site components for public company pages; do not add a second router, because the existing framework owns route matching and server rendering. Keep `/products` as a path layout with a catalogue index leaf so product detail pages can set self-referencing SEO metadata independently.
- Keep the static product catalogue and supplied company facts in shared frontend data; the company website does not collect or persist submissions, so enquiries open a prefilled email instead.

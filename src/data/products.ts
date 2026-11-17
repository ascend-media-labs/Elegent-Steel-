import billetsImage from "@/assets/steel-billets-stockyard.png.asset.json";
import logoImage from "@/assets/elegant-metals-logo.png.asset.json";
import roundBarsImage from "@/assets/steel-round-bars.png.asset.json";
import bloomsImage from "@/assets/steel-blooms.png.asset.json";
import bundledBarsImage from "@/assets/bundled-round-bars.png.asset.json";

export const company = {
  name: "Elegant Metals & Minerals Pvt Ltd",
  email: "elegantmetmin@gmail.com",
  phone: "+91 94406 22520",
  phoneHref: "tel:+919440622520",
  address: "Plot No. 4, IDA PedaGantyada, Visakhapatnam – 530022, Andhra Pradesh, India",
  shortAddress: "Plot No. 4, IDA PedaGantyada, Visakhapatnam – 530022",
  directions: "https://www.google.com/maps/search/?api=1&query=Plot%20No.%204%2C%20IDA%20PedaGantyada%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20530022%2C%20India",
};

export const imageSet = {
  logo: logoImage.url,
  billets: { src: billetsImage.url, alt: "Square-section billets and rectangular steel sections in the stockyard", label: "Square-section billets" },
  roundBars: { src: roundBarsImage.url, alt: "Round steel bars arranged in the stockyard", label: "Round steel bars" },
  blooms: { src: bloomsImage.url, alt: "Square and rectangular steel blooms in the stockyard", label: "Steel blooms" },
  bundledBars: { src: bundledBarsImage.url, alt: "Bundles of long round steel bars", label: "Bundled round bars" },
};

export const products = [
  {
    slug: "billets", title: "Billets", heading: "Steel Billets", category: "SQUARE-SECTION STEEL",
    description: "Steel billets supplied in multiple cross-sectional dimensions for downstream steel processing and industrial requirements.",
    detailDescription: "Explore our range of steel billets available in different cross-sectional dimensions for industrial steel processing requirements.",
    sizes: ["65 × 65 mm", "90 × 90 mm", "125 × 125 mm"], image: imageSet.billets.src, alt: imageSet.billets.alt,
  },
  {
    slug: "blooms", title: "Blooms", heading: "Steel Blooms", category: "SQUARE & RECTANGULAR STEEL",
    description: "Steel blooms available in different dimensions to support industrial steel processing and manufacturing requirements.",
    detailDescription: "Steel blooms available in different dimensions to support industrial steel processing and manufacturing requirements.",
    sizes: ["150 × 150 mm", "200 × 200 mm", "250 × 250 mm", "250 × 320 mm"], image: imageSet.blooms.src, alt: imageSet.blooms.alt,
  },
  {
    slug: "round-bars", title: "Round Bars", heading: "Steel Round Bars", category: "ROUND STEEL PRODUCTS",
    description: "Round steel products available in a wide dimensional range for various industrial and manufacturing applications.",
    detailDescription: "Explore round steel products available in a wide range of diameters to support different industrial requirements.",
    sizes: ["20 mm to 380 mm"], image: imageSet.roundBars.src, alt: imageSet.roundBars.alt,
  },
];

export const galleryImages = [imageSet.billets, imageSet.roundBars, imageSet.blooms, imageSet.bundledBars];

export const applicationAreas = [
  { title: "Infrastructure & construction", icon: "Building2" },
  { title: "Engineering industries", icon: "Cog" },
  { title: "Steel processing", icon: "Factory" },
  { title: "Manufacturing", icon: "Boxes" },
  { title: "Industrial fabrication", icon: "Construction" },
  { title: "General industrial applications", icon: "Wrench" },
];
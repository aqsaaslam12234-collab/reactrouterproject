import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("feature", "routes/feature.tsx"),
    route("cost", "routes/cost.tsx"),
    route("contact", "routes/contact.tsx")

] satisfies RouteConfig;

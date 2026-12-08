
import { createFileRoute } from "@tanstack/react-router";
import { AboutUsPage } from "@/components/new-pages/NewPages";

export const Route = createFileRoute("/about-us")({
  component: AboutUsPage,
});

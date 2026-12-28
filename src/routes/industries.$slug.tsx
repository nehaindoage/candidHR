import { createFileRoute } from "@tanstack/react-router";
import { IndustryDetailPage } from "@/components/new-pages/NewPages";
export const Route = createFileRoute("/industries/$slug")({
  component: IndustryRoute,
});
function IndustryRoute() {
  const { slug } = Route.useParams();
  return <IndustryDetailPage slug={slug} />;
}

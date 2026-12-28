import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/skills-based-hiring")({
  head: () => infoHead("skills-based-hiring"),
  component: () => <InfoPage slug="skills-based-hiring" />,
});

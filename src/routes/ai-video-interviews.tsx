import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info/InfoPage";
import { infoHead } from "@/components/info/pages";

export const Route = createFileRoute("/ai-video-interviews")({
  head: () => infoHead("ai-video-interviews"),
  component: () => <InfoPage slug="ai-video-interviews" />,
});

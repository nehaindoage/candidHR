import { createFileRoute } from "@tanstack/react-router";
import { CustomerStoriesPage } from "@/components/new-pages/NewPages";
export const Route = createFileRoute("/customer-stories")({ component: CustomerStoriesPage });

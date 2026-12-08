import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/new-pages/NewPages";
export const Route = createFileRoute("/industries")({ component: IndustriesPage });

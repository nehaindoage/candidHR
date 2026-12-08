import { createFileRoute } from "@tanstack/react-router";
import { CostPerHirePage } from "@/components/new-pages/NewPages";
export const Route = createFileRoute("/cost-per-hire-calculator")({ component: CostPerHirePage });

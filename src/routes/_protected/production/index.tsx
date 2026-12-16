import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/PagePlaceholder";

export const Route = createFileRoute("/_protected/production/")({
  component: ProductionPage,
});

function ProductionPage() {
  return <PagePlaceholder title="Production" />;
}

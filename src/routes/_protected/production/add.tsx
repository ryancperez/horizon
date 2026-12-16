import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/PagePlaceholder";

export const Route = createFileRoute("/_protected/production/add")({
  component: AddToProductionPage,
});

function AddToProductionPage() {
  return <PagePlaceholder title="Add to Production" />;
}

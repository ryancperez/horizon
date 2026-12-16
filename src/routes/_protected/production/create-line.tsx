import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/PagePlaceholder";

export const Route = createFileRoute("/_protected/production/create-line")({
  component: CreateProductionLinePage,
});

function CreateProductionLinePage() {
  return <PagePlaceholder title="Create New Production Line" />;
}

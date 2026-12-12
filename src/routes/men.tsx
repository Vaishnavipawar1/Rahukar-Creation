import { createFileRoute } from "@tanstack/react-router";
import { ListingPage, menCatalog } from "../components/site-pages";
export const Route = createFileRoute("/men")({
  component: () => (
    <ListingPage
      eyebrow="For him"
      title="Men"
      description="Festive kurtas and traditional occasion wear, thoughtfully selected."
      products={menCatalog}
    />
  ),
});

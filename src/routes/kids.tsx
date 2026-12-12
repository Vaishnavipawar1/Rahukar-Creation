import { createFileRoute } from "@tanstack/react-router";
import { ListingPage, kidsCatalog } from "../components/site-pages";
export const Route = createFileRoute("/kids")({
  component: () => (
    <ListingPage
      eyebrow="Little celebrations"
      title="Kids"
      description="Comfortable, cheerful styles for family days and festive memories."
      products={kidsCatalog}
    />
  ),
});

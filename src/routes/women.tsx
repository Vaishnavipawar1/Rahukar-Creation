import { createFileRoute } from "@tanstack/react-router";
import { ListingPage, catalog } from "../components/site-pages";
export const Route = createFileRoute("/women")({
  component: () => (
    <ListingPage
      eyebrow="For her"
      title="Women"
      description="Sarees, ethnic stories and modern silhouettes for every version of you."
      products={[catalog[0], catalog[1]]}
    />
  ),
});

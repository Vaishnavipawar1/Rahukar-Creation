import { createFileRoute } from "@tanstack/react-router";
import { ListingPage } from "../components/site-pages";
export const Route = createFileRoute("/new-arrivals")({
  component: () => (
    <ListingPage
      eyebrow="The latest edit"
      title="New arrivals"
      description="Fresh silhouettes, considered details and pieces made for the moments ahead."
    />
  ),
});

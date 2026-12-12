import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/site-pages";
const edits = [
  { name: "The Wedding Edit", image: "/fashion/category-sarees.jpg" },
  { name: "Festive Favourites", image: "/fashion/category-womens-ethnic.jpg" },
  { name: "Everyday Elegance", image: "/fashion/category-womens-western.jpg" },
];
export const Route = createFileRoute("/collections")({ component: CollectionsPage });
function CollectionsPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="collection-page">
        <div className="listing-intro">
          <p className="eyebrow">Curated stories</p>
          <h1>Collections</h1>
          <p>Find a look for the feeling, the gathering and the story you are stepping into.</p>
        </div>
        <div className="collection-grid">
          {edits.map((edit) => (
            <Link to="/new-arrivals" className="collection-tile" key={edit.name}>
              <img src={edit.image} alt={edit.name} />
              <span>{edit.name}</span>
              <small>
                Explore edit <ArrowRight />
              </small>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

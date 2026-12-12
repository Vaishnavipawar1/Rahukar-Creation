import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "../components/site-pages";
export const Route = createFileRoute("/about")({ component: AboutPage });
function AboutPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="about-page">
        <section className="about-hero">
          <img src="/fashion/campaign-hero.jpg" alt="Rahukar Creation fashion campaign" />
          <div>
            <p className="eyebrow light">Our story</p>
            <h1>
              For every story
              <br />
              worth dressing for.
            </h1>
          </div>
        </section>
        <section className="about-copy">
          <p className="eyebrow">Rahukar Creation</p>
          <h2>One store. Every style. Every family.</h2>
          <p>
            Rahukar Creation brings together the warmth of a family store and the feeling of a
            carefully edited wardrobe. From the first celebration to the everyday moments in
            between, we believe getting dressed should feel personal, joyful and entirely your own.
          </p>
          <a className="outline-link" href="#footer">
            Visit our store <ArrowRight size={15} />
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

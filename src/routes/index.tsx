import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Instagram,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import homeBanner from "../assets/home banner.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Rahukar Creation | Style for every story" },
      {
        name: "description",
        content:
          "Discover sarees, occasion wear, festive kurtas and family fashion at Rahukar Creation.",
      },
    ],
  }),
});

const categories = [
  { name: "Sarees", image: "/fashion/category-sarees.jpg" },
  { name: "Women's Ethnic", image: "/fashion/category-womens-ethnic.jpg" },
  { name: "Women's Western", image: "/fashion/category-womens-western.jpg" },
  { name: "Men's Traditional", image: "/fashion/category-men.jpg" },
  { name: "Kids Wear", image: "/fashion/category-kids.jpg" },
];
const products = [
  {
    name: "Noor Wine Silk Saree",
    type: "Festive edit",
    price: "Enquire for price",
    image: "/fashion/product-wine-saree.jpg",
    code: "RC-SAR-101",
  },
  {
    name: "Sage Textured Co-ord",
    type: "Women's western",
    price: "Enquire for price",
    image: "/fashion/product-sage-coord.jpg",
    code: "RC-WES-204",
  },
  {
    name: "Riwaayat Rust Kurta",
    type: "Men's traditional",
    price: "Enquire for price",
    image: "/fashion/product-rust-kurta.jpg",
    code: "RC-MEN-310",
  },
  {
    name: "Navy Celebration Kurta",
    type: "Men's traditional",
    price: "Enquire for price",
    image: "/fashion/product-navy-kurta.jpg",
    code: "RC-MEN-311",
  },
  {
    name: "Aarohi Festive Drape",
    type: "Sarees",
    price: "Enquire for price",
    image: "/fashion/product-wine-saree.jpg",
    code: "RC-SAR-102",
  },
  {
    name: "The Sunday Set",
    type: "Women's western",
    price: "Enquire for price",
    image: "/fashion/product-sage-coord.jpg",
    code: "RC-WES-205",
  },
  {
    name: "Kesar Occasion Kurta",
    type: "Men's traditional",
    price: "Enquire for price",
    image: "/fashion/product-rust-kurta.jpg",
    code: "RC-MEN-312",
  },
  {
    name: "Midnight Festive Set",
    type: "Men's traditional",
    price: "Enquire for price",
    image: "/fashion/product-navy-kurta.jpg",
    code: "RC-MEN-313",
  },
];
const occasions = [
  { title: "The Wedding Edit", image: "/fashion/category-sarees.jpg" },
  { title: "Festive Favourites", image: "/fashion/category-womens-ethnic.jpg" },
  { title: "Everyday Elegance", image: "/fashion/category-womens-western.jpg" },
  { title: "Family Celebrations", image: "/fashion/category-kids.jpg" },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState<(typeof products)[number] | null>(null);
  const [announcement, setAnnouncement] = useState(0);
  const announcements = [
    "Discover our latest festive collection",
    "One store. Every style. Every family.",
    "Visit Rahukar Creation for your next occasion",
  ];
  useEffect(() => {
    const interval = window.setInterval(
      () => setAnnouncement((current) => (current + 1) % announcements.length),
      4200,
    );
    return () => window.clearInterval(interval);
  }, [announcements.length]);

  return (
    <div className="site-shell">
      <div className="announcement-bar" aria-live="polite">
        {announcements[announcement]}
      </div>
      <header className="site-header">
        <button className="mobile-icon" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={20} />
        </button>
        <a className="brand-mark" href="#top" aria-label="Rahukar Creation home">
          <span>RAHUKAR</span>
          <small>CREATION</small>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#top">Home</a>
          <a href="/new-arrivals">New Arrivals</a>
          <a href="/women">Women</a>
          <a href="/men">Men</a>
          <a href="/kids">Kids</a>
          <a href="/collections">Collections</a>
          <a href="/about">About Us</a>
        </nav>
        <div className="header-actions">
          <button aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Search size={18} />
          </button>
          <button aria-label="Wishlist">
            <Heart size={18} />
          </button>
          <button aria-label="Enquiry">
            <ShoppingBag size={18} />
          </button>
        </div>
      </header>
      {searchOpen && (
        <div className="search-panel">
          <div className="search-inner">
            <Search size={18} />
            <input autoFocus placeholder="Search the collection" />
            <button aria-label="Close search" onClick={() => setSearchOpen(false)}>
              <X size={18} />
            </button>
          </div>
        </div>
      )}
      {menuOpen && (
        <div className="mobile-drawer">
          <div className="drawer-top">
            <a className="brand-mark" href="#top">
              <span>RAHUKAR</span>
              <small>CREATION</small>
            </a>
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={22} />
            </button>
          </div>
          <nav>
            <a href="#top" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#new-arrivals" onClick={() => setMenuOpen(false)}>
              New Arrivals
            </a>
            <a href="#categories" onClick={() => setMenuOpen(false)}>
              Women <ChevronDown size={16} />
            </a>
            <a href="#looks" onClick={() => setMenuOpen(false)}>
              Men <ChevronDown size={16} />
            </a>
            <a href="#occasions" onClick={() => setMenuOpen(false)}>
              Kids <ChevronDown size={16} />
            </a>
            <a href="#story" onClick={() => setMenuOpen(false)}>
              Collections
            </a>
            <a href="#footer" onClick={() => setMenuOpen(false)}>
              About Us
            </a>
          </nav>
          <div className="drawer-note">One store. Every style. Every family.</div>
        </div>
      )}
      <main id="top">
        <section className="hero-section">
          <img src={homeBanner} alt="The Rahukar Edit fashion campaign" />
          <div className="hero-overlay">
            <p className="eyebrow light">The Rahukar Edit</p>
            <h1>
              Style for
              <br />
              every story.
            </h1>
            <a className="text-link light" href="#categories">
              Explore collections <ArrowRight size={15} />
            </a>
          </div>
          <div className="hero-scroll">
            Scroll to discover <span />
          </div>
        </section>
        <section className="section category-section" id="categories">
          <div className="category-heading">
            <h2>Shop by category</h2>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a className="category-item" href="#new-arrivals" key={category.name}>
                <div className="image-frame">
                  <img src={category.image} alt={category.name} loading="lazy" />
                </div>
                <span>{category.name}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="story-section" id="story">
          <div className="story-image">
            <img src="/fashion/campaign-hero.jpg" alt="Festive fashion details" loading="lazy" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">The festive edit</p>
            <h2>Made for moments that matter.</h2>
            <p>
              Discover timeless traditions, contemporary silhouettes and beautiful styles for every
              celebration.
            </p>
            <a className="outline-link" href="#new-arrivals">
              Explore the edit <ArrowRight size={15} />
            </a>
          </div>
        </section>
        <section className="section products-section" id="new-arrivals">
          <div className="section-heading centered">
            <div>
              <p className="eyebrow">Just in</p>
              <h2>New arrivals</h2>
              <p className="section-subtitle">The latest additions to your wardrobe.</p>
            </div>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={`${product.code}-${index}`}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <button
                    className="wishlist-button"
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    <Heart size={17} />
                  </button>
                  <button className="quick-view" onClick={() => setQuickView(product)}>
                    Quick view
                  </button>
                </div>
                <div className="product-meta">
                  <p>{product.name}</p>
                  <span>{product.price}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="center-action">
            <a className="outline-link" href="#footer">
              Explore more <ArrowRight size={15} />
            </a>
          </div>
        </section>
        <section className="section looks-section" id="looks">
          <div className="section-heading centered">
            <div>
              <p className="eyebrow">Styled together</p>
              <h2>Shop the looks</h2>
            </div>
          </div>
          <div className="looks-grid">
            <div className="look-card">
              <img
                src="/fashion/category-womens-ethnic.jpg"
                alt="Woman in an occasion outfit"
                loading="lazy"
              />
              <div className="look-caption">
                <span>Festive layers</span>
                <a href="#new-arrivals">
                  Shop the look <ArrowRight size={15} />
                </a>
              </div>
              <button className="hotspot one" aria-label="View festive product">
                <Sparkles size={13} />
              </button>
            </div>
            <div className="look-card">
              <img src="/fashion/category-kids.jpg" alt="Family celebration edit" loading="lazy" />
              <div className="look-caption">
                <span>Family celebrations</span>
                <a href="#new-arrivals">
                  Shop the look <ArrowRight size={15} />
                </a>
              </div>
              <button className="hotspot two" aria-label="View family product">
                <Sparkles size={13} />
              </button>
            </div>
          </div>
        </section>
        <section className="section occasions-section" id="occasions">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Find your moment</p>
              <h2>Dress for the occasion</h2>
            </div>
            <a className="text-link" href="#new-arrivals">
              View all <ArrowRight size={15} />
            </a>
          </div>
          <div className="occasion-grid">
            {occasions.map((occasion) => (
              <a className="occasion-item" href="#new-arrivals" key={occasion.title}>
                <img src={occasion.image} alt={occasion.title} loading="lazy" />
                <span>{occasion.title}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="reviews-section">
          <div className="review-mark">“</div>
          <p className="eyebrow">Loved by our customers</p>
          <blockquote>
            Beautiful collection, warm service and something for everyone in the family. Rahukar has
            become our occasion destination.
          </blockquote>
          <div className="review-byline">
            <span>Google review</span>
            <span className="stars">★★★★★</span>
          </div>
          <a className="text-link" href="#footer">
            Read all reviews <ArrowRight size={15} />
          </a>
        </section>
        <section className="visit-section">
          <img
            src="/fashion/campaign-hero.jpg"
            alt="Visit Rahukar Creation in store"
            loading="lazy"
          />
          <div className="visit-copy">
            <p className="eyebrow light">Come by and see</p>
            <h2>Experience Rahukar in person.</h2>
            <p>Find your next favourite look, with a little help from our family.</p>
            <a className="text-link light" href="#footer">
              Get directions <ArrowRight size={15} />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer" id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand-mark" href="#top">
              <span>RAHUKAR</span>
              <small>CREATION</small>
            </a>
            <p>
              One store. Every style.
              <br />
              Every family.
            </p>
            <div className="socials">
              <a href="https://instagram.com" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="https://wa.me/919999999999" aria-label="WhatsApp">
                <span className="whatsapp-glyph">◌</span>
              </a>
            </div>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <a href="#new-arrivals">New Arrivals</a>
            <a href="#categories">Sarees</a>
            <a href="#categories">Women</a>
            <a href="#looks">Men</a>
            <a href="#occasions">Kids</a>
          </div>
          <div>
            <p className="footer-label">Customer care</p>
            <a href="#story">About Us</a>
            <a href="#footer">Contact Us</a>
            <a href="#footer">FAQs</a>
            <a href="#footer">Size Guide</a>
            <a href="#footer">Privacy Policy</a>
          </div>
          <div>
            <p className="footer-label">Visit us</p>
            <p className="address">
              Your verified store address
              <br />
              will appear here.
            </p>
            <a href="#footer">
              View on Google Maps <ArrowRight size={14} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rahukar Creation. All rights reserved.</span>
          <span>Made for every story.</span>
        </div>
      </footer>
      {quickView && (
        <div className="modal-backdrop" role="presentation" onClick={() => setQuickView(null)}>
          <div
            className="quick-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Quick view"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close quick view"
              onClick={() => setQuickView(null)}
            >
              <X size={20} />
            </button>
            <div className="modal-image">
              <img src={quickView.image} alt={quickView.name} />
            </div>
            <div className="modal-copy">
              <p className="eyebrow">{quickView.type}</p>
              <h2>{quickView.name}</h2>
              <p className="modal-price">{quickView.price}</p>
              <p className="modal-code">Product code · {quickView.code}</p>
              <p className="modal-note">
                For size, colour and availability, speak with our styling team.
              </p>
              <a
                className="primary-link"
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
              >
                Enquire on WhatsApp <ArrowRight size={15} />
              </a>
              <a className="outline-link" href="#new-arrivals" onClick={() => setQuickView(null)}>
                View full details <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart } from "lucide-react";

export const catalog = [
  {
    name: "Noor Wine Silk Saree",
    type: "Sarees",
    price: "Enquire for price",
    image: "/fashion/product-wine-saree.jpg",
    code: "RC-SAR-101",
  },
  {
    name: "Sage Textured Co-ord",
    type: "Women",
    price: "Enquire for price",
    image: "/fashion/product-sage-coord.jpg",
    code: "RC-WES-204",
  },
  {
    name: "Riwaayat Rust Kurta",
    type: "Men",
    price: "Enquire for price",
    image: "/fashion/product-rust-kurta.jpg",
    code: "RC-MEN-310",
  },
  {
    name: "Navy Celebration Kurta",
    type: "Men",
    price: "Enquire for price",
    image: "/fashion/product-navy-kurta.jpg",
    code: "RC-MEN-311",
  },
];

export const menCatalog = [
  {
    name: "Navy Celebration Kurta",
    type: "Men",
    price: "Enquire for price",
    image: "/fashion/product-navy-kurta.jpg",
    code: "RC-MEN-311",
  },
  {
    name: "Rahukar Classic Menswear",
    type: "Men",
    price: "Enquire for price",
    image: "/fashion/category-men.jpg",
    code: "RC-MEN-312",
  },
];

export const kidsCatalog = [
  {
    name: "Little Celebration Edit",
    type: "Kids",
    price: "Enquire for price",
    image: "/fashion/category-kids.jpg",
    code: "RC-KID-401",
  },
  {
    name: "Family Festive Kidswear",
    type: "Kids",
    price: "Enquire for price",
    image: "/fashion/category-kids.jpg",
    code: "RC-KID-402",
  },
];

export function SiteHeader() {
  return (
    <>
      <div className="announcement-bar">Discover our latest festive collection</div>
      <header className="site-header">
        <Link className="mobile-icon" to="/" aria-label="Home">
          RC
        </Link>
        <Link className="brand-mark" to="/" aria-label="Rahukar Creation home">
          <span>RAHUKAR</span>
          <small>CREATION</small>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link to="/">Home</Link>
          <Link to="/new-arrivals">New Arrivals</Link>
          <Link to="/women">Women</Link>
          <Link to="/men">Men</Link>
          <Link to="/kids">Kids</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/about">About Us</Link>
        </nav>
        <div className="header-actions">
          <Link to="/new-arrivals" aria-label="Search">
            ⌕
          </Link>
          <Link to="/new-arrivals" aria-label="Wishlist">
            ♡
          </Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-mark" to="/">
            <span>RAHUKAR</span>
            <small>CREATION</small>
          </Link>
          <p>
            One store. Every style.
            <br />
            Every family.
          </p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link to="/new-arrivals">New Arrivals</Link>
          <Link to="/women">Women</Link>
          <Link to="/men">Men</Link>
          <Link to="/kids">Kids</Link>
        </div>
        <div>
          <p className="footer-label">Customer care</p>
          <Link to="/about">About Us</Link>
          <a href="mailto:hello@rahukarcreation.com">Contact Us</a>
          <a href="#footer">FAQs</a>
          <a href="#footer">Size Guide</a>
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
  );
}

export function ProductCard({ product }: { product: (typeof catalog)[number] }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button className="wishlist-button" aria-label={`Add ${product.name} to wishlist`}>
          <Heart size={17} />
        </button>
        <Link className="quick-view" to="/new-arrivals">
          View product
        </Link>
      </div>
      <div className="product-meta">
        <p>{product.name}</p>
        <span>{product.price}</span>
      </div>
    </article>
  );
}

export function ListingPage({
  title,
  eyebrow,
  description,
  products = catalog,
}: {
  title: string;
  eyebrow: string;
  description: string;
  products?: typeof catalog;
}) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="listing-page">
        <div className="listing-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="listing-toolbar">
          <span>{products.length} styles</span>
          <button>Filter & sort ↓</button>
        </div>
        <div className="product-grid">
          {products.concat(products).map((product, index) => (
            <ProductCard
              product={{ ...product, code: `${product.code}-${index}` }}
              key={`${product.code}-${index}`}
            />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

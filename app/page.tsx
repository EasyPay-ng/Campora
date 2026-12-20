"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { fileToDataUrl, isFirebaseConfigured, publishProperty } from "@/lib/firebase";
import { formatNaira, listings } from "@/lib/listings";
import type { ListingPurpose, Property } from "@/lib/types";

const typeOptions = ["Any type", "Apartment", "Duplex", "Bungalow", "Terrace", "Land"];
const priceOptions = [
  { label: "Any price", value: "" },
  { label: "Up to ₦50m", value: "50000000" },
  { label: "Up to ₦100m", value: "100000000" },
  { label: "Up to ₦200m", value: "200000000" },
  { label: "Up to ₦500m", value: "500000000" },
];

function Icon({ name, size = 20 }: { name: "pin" | "search" | "heart" | "bed" | "bath" | "area" | "arrow" | "check" | "close" | "camera" | "plus" | "home" | "menu" | "sparkle"; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const paths: Record<typeof name, React.ReactNode> = {
    pin: <><path d="M20 10c0 4.5-8 11-8 11S4 14.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></>,
    search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></>,
    heart: <path d="M20.8 8.5c0 5.1-8.8 10.2-8.8 10.2S3.2 13.6 3.2 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.5Z"/>,
    bed: <><path d="M3 17V9.5M3 14h18v3M6 14v-3.5A2.5 2.5 0 0 1 8.5 8H11a2 2 0 0 1 2 2v4M13 10a2 2 0 0 1 2-2h2.5a3.5 3.5 0 0 1 3.5 3.5V17"/><path d="M3 17v2m18-2v2"/></>,
    bath: <><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z"/><path d="M7 12V7a2 2 0 0 1 4 0v1"/><path d="M4 20v1m16-1v1"/></>,
    area: <><path d="M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4"/><path d="M9 5H5m14 0h-4M5 19h4m6 0h4"/></>,
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    check: <path d="m5 12 4.2 4.2L19 6.5"/>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    camera: <><path d="M4 8h3l1.4-2h7.2L17 8h3v11H4V8Z"/><circle cx="12" cy="13" r="3.2"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    home: <><path d="m3 11 9-7 9 7v9H3v-9Z"/><path d="M9 20v-5h6v5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    sparkle: <><path d="m12 3 .9 5.1L18 9l-5.1.9L12 15l-.9-5.1L6 9l5.1-.9L12 3Z"/><path d="m18.5 15 .4 2.1 2.1.4-2.1.4-.4 2.1-.4-2.1-2.1-.4 2.1-.4.4-2.1Z"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function PropertyCard({ property, saved, onSave, onOpen }: { property: Property; saved: boolean; onSave: (id: string) => void; onOpen: (property: Property) => void }) {
  return (
    <article className="property-card">
      <button className="card-image" type="button" onClick={() => onOpen(property)} aria-label={`View ${property.title}`}>
        <img src={property.image} alt={property.title} />
        <span className="purpose-badge">For {property.purpose}</span>
        {property.featured && <span className="featured-badge"><Icon name="sparkle" size={14} /> Featured</span>}
      </button>
      <div className="card-content">
        <div className="card-price-row">
          <p className="card-price">{formatNaira(property.price)}<small>{property.priceLabel}</small></p>
          <button className={`save-button ${saved ? "is-saved" : ""}`} type="button" onClick={() => onSave(property.id)} aria-label={`Save ${property.title}`}><Icon name="heart" size={19} /></button>
        </div>
        <button type="button" className="card-title" onClick={() => onOpen(property)}>{property.title}</button>
        <p className="card-location"><Icon name="pin" size={15} /> {property.location}</p>
        <div className="property-facts">
          {property.bedrooms > 0 && <span><Icon name="bed" size={17} /> {property.bedrooms} beds</span>}
          {property.bathrooms > 0 && <span><Icon name="bath" size={17} /> {property.bathrooms} baths</span>}
          <span><Icon name="area" size={16} /> {property.area}</span>
        </div>
        <div className="card-foot">
          <span>{property.posted}</span>
          {property.verified && <span className="verified"><Icon name="check" size={14} /> Verified</span>}
        </div>
      </div>
    </article>
  );
}

function PropertyModal({ property, saved, onClose, onSave }: { property: Property; saved: boolean; onClose: () => void; onSave: () => void }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="modal-layer" role="presentation" onMouseDown={onClose}>
      <section className="property-modal" role="dialog" aria-modal="true" aria-label={property.title} onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close property details"><Icon name="close" /></button>
        <div className="modal-image"><img src={property.image} alt={property.title} /><span className="purpose-badge">For {property.purpose}</span></div>
        <div className="modal-body">
          <div className="modal-heading"><div><p className="eyebrow">{property.type} · {property.location}</p><h2>{property.title}</h2><p className="modal-price">{formatNaira(property.price)} <small>{property.priceLabel}</small></p></div><button className={`save-button modal-save ${saved ? "is-saved" : ""}`} type="button" onClick={onSave}><Icon name="heart" /> {saved ? "Saved" : "Save"}</button></div>
          <div className="modal-facts"><span><Icon name="bed" /> {property.bedrooms} bedrooms</span><span><Icon name="bath" /> {property.bathrooms} bathrooms</span><span><Icon name="area" /> {property.area}</span></div>
          <p className="modal-description">{property.description}</p>
          <div className="feature-list">{property.features.map((feature) => <span key={feature}><Icon name="check" size={15} /> {feature}</span>)}</div>
          <div className="agent-panel"><div className="agent-avatar">C</div><div><strong>Campora Verified Partner</strong><p>Usually responds within a few hours</p></div><a href="tel:+2348000000000" className="primary-button">Contact agent <Icon name="arrow" size={17} /></a></div>
        </div>
      </section>
    </div>
  );
}

type ListingFormProps = { onClose: () => void; onToast: (message: string) => void };
function ListingForm({ onClose, onToast }: ListingFormProps) {
  const [previews, setPreviews] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "saving">("idle");
  const [error, setError] = useState("");

  async function addImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    const valid = files.filter((file) => file.type.startsWith("image/") && file.size <= 4 * 1024 * 1024).slice(0, 5 - previews.length);
    if (valid.length !== files.length) setError("Use image files under 4 MB. You can add up to 5 photos.");
    if (!valid.length) return;
    const dataUrls = await Promise.all(valid.map(fileToDataUrl));
    setPreviews((current) => [...current, ...dataUrls]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!previews.length) return setError("Please add at least one property photo.");
    if (!isFirebaseConfigured) return setError("Firebase is not configured yet. Add the public Firebase values in .env.local to publish Base64 images.");

    const data = new FormData(event.currentTarget);
    setStatus("saving");
    try {
      await publishProperty({
        title: String(data.get("title")), purpose: String(data.get("purpose")) as ListingPurpose,
        propertyType: String(data.get("propertyType")), location: String(data.get("location")), price: Number(data.get("price")),
        bedrooms: Number(data.get("bedrooms")), bathrooms: Number(data.get("bathrooms")), description: String(data.get("description")),
        contactName: String(data.get("contactName")), contactPhone: String(data.get("contactPhone")),
      }, previews);
      onToast("Your listing has been sent for review.");
      onClose();
    } catch (publishError) {
      setError(publishError instanceof Error ? publishError.message : "We could not publish your listing. Please try again.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div className="modal-layer" role="presentation" onMouseDown={onClose}>
      <section className="listing-modal" role="dialog" aria-modal="true" aria-label="List a property" onMouseDown={(event) => event.stopPropagation()}>
        <div className="form-heading"><div><p className="eyebrow">Owner & agent portal</p><h2>List your property</h2><p>Reach people ready to make their next move.</p></div><button className="modal-close inline-close" type="button" onClick={onClose} aria-label="Close listing form"><Icon name="close" /></button></div>
        <div className="base64-note"><Icon name="camera" size={18} /><span><strong>Base64 image upload</strong> — your photos are converted to data URLs, then sent to Firebase Storage.</span></div>
        <form className="listing-form" onSubmit={submit}>
          <label className="wide">Property title<input name="title" required placeholder="e.g. Four-bedroom terrace in Jabi" /></label>
          <label>Listing type<select name="purpose" defaultValue="Buy"><option>Buy</option><option>Rent</option></select></label>
          <label>Property type<select name="propertyType" defaultValue="Apartment">{typeOptions.slice(1).map((option) => <option key={option}>{option}</option>)}</select></label>
          <label className="wide">Location<input name="location" required placeholder="Area, city" /></label>
          <label>Price (₦)<input name="price" type="number" min="0" required placeholder="85000000" /></label>
          <label>Bedrooms<select name="bedrooms" defaultValue="3">{[0, 1, 2, 3, 4, 5, 6, 7].map((value) => <option key={value} value={value}>{value === 0 ? "Studio / none" : value}</option>)}</select></label>
          <label>Bathrooms<select name="bathrooms" defaultValue="3">{[1, 2, 3, 4, 5, 6, 7].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="wide">Description<textarea name="description" required rows={3} placeholder="Tell buyers what makes this property special." /></label>
          <label>Contact name<input name="contactName" required placeholder="Your name" /></label>
          <label>Phone number<input name="contactPhone" required placeholder="0800 000 0000" /></label>
          <div className="wide image-upload">
            <div className="upload-label"><strong>Property photos</strong><span>JPG, PNG or WEBP · max. 4 MB each</span></div>
            <div className="preview-grid">
              {previews.map((preview, index) => <div className="preview" key={preview}><img src={preview} alt={`Property upload ${index + 1}`} /><button type="button" aria-label="Remove image" onClick={() => setPreviews((current) => current.filter((_, position) => position !== index))}><Icon name="close" size={15} /></button></div>)}
              {previews.length < 5 && <label className="upload-tile"><Icon name="plus" /><span>Add photo</span><input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={addImages} /></label>}
            </div>
          </div>
          {error && <p className="form-error wide">{error}</p>}
          <div className="form-actions wide"><span>Listings are reviewed before appearing on Campora.</span><button className="primary-button" disabled={status === "saving"}>{status === "saving" ? "Publishing…" : "Publish listing"} <Icon name="arrow" size={17} /></button></div>
        </form>
      </section>
    </div>
  );
}

export default function Home() {
  const [purpose, setPurpose] = useState<ListingPurpose>("Buy");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("Any type");
  const [bedrooms, setBedrooms] = useState("Any bedrooms");
  const [maxPrice, setMaxPrice] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Property | null>(null);
  const [listingOpen, setListingOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("campora-saved-listings");
    if (stored) setSaved(JSON.parse(stored));
  }, []);
  useEffect(() => {
    if (toast) { const timer = window.setTimeout(() => setToast(""), 4000); return () => window.clearTimeout(timer); }
  }, [toast]);

  const results = useMemo(() => listings.filter((property) => {
    const locationMatches = !location || `${property.location} ${property.title}`.toLowerCase().includes(location.toLowerCase());
    const typeMatches = propertyType === "Any type" || property.type === propertyType;
    const bedroomsMatches = bedrooms === "Any bedrooms" || property.bedrooms >= Number(bedrooms);
    const priceMatches = !maxPrice || property.price <= Number(maxPrice);
    return property.purpose === purpose && locationMatches && typeMatches && bedroomsMatches && priceMatches;
  }), [purpose, location, propertyType, bedrooms, maxPrice]);

  function save(id: string) {
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      window.localStorage.setItem("campora-saved-listings", JSON.stringify(next));
      return next;
    });
  }
  function runSearch() { document.getElementById("homes")?.scrollIntoView({ behavior: "smooth", block: "start" }); }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Campora home"><span className="brand-mark"><Icon name="home" size={20} /></span>campora</a>
        <nav className={mobileNav ? "open" : ""} aria-label="Main navigation"><a href="#homes" onClick={() => setMobileNav(false)}>Find a home</a><a href="#how-it-works" onClick={() => setMobileNav(false)}>How it works</a><a href="#owners" onClick={() => setMobileNav(false)}>For owners</a></nav>
        <div className="header-actions"><button type="button" className="saved-link" onClick={() => { setPurpose("Buy"); document.getElementById("homes")?.scrollIntoView({ behavior: "smooth" }); }}><Icon name="heart" size={18} /><span>Saved</span>{saved.length > 0 && <b>{saved.length}</b>}</button><button type="button" className="outline-button" onClick={() => setListingOpen(true)}>List a property <Icon name="arrow" size={16} /></button></div>
        <button type="button" className="mobile-menu" onClick={() => setMobileNav((value) => !value)} aria-label="Toggle menu"><Icon name="menu" /></button>
      </header>

      <section id="top" className="hero-section">
        <div className="hero-copy"><p className="hero-kicker"><span></span> Nigeria's thoughtful property marketplace</p><h1>Find a place<br /><em>that feels right.</em></h1><p className="hero-summary">Beautiful homes. Clear details. A better way to buy, rent or list property across Nigeria.</p><div className="hero-actions"><button className="primary-button large" type="button" onClick={runSearch}>Explore homes <Icon name="arrow" size={18} /></button><button className="text-button" type="button" onClick={() => setListingOpen(true)}>I want to list <span>→</span></button></div><div className="hero-proof"><div className="faces"><i>O</i><i>K</i><i>A</i><i>M</i></div><span><strong>500+ homes</strong><br />ready to explore</span></div></div>
        <div className="hero-art" aria-label="A featured Campora home"><div className="art-glow"></div><img src={listings[0].image} alt="Featured Campora home" /><div className="hero-home-label"><span className="mini-pin"><Icon name="pin" size={15} /></span><div><small>Featured in Jabi</small><strong>Aurelia Terrace</strong></div><span className="hero-price">₦185m</span></div><div className="art-dots"><i></i><i></i><i></i></div></div>
      </section>

      <section className="search-wrap" aria-label="Search for properties"><div className="search-panel"><div className="purpose-switch"><button type="button" className={purpose === "Buy" ? "active" : ""} onClick={() => setPurpose("Buy")}>Buy</button><button type="button" className={purpose === "Rent" ? "active" : ""} onClick={() => setPurpose("Rent")}>Rent</button></div><label className="search-field location-field"><span>Location</span><div><Icon name="pin" size={19} /><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Where do you want to live?" /></div></label><label className="search-field"><span>Property type</span><select value={propertyType} onChange={(event) => setPropertyType(event.target.value)}>{typeOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label className="search-field"><span>Price range</span><select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}>{priceOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select></label><button type="button" className="search-button" onClick={runSearch}><Icon name="search" size={19} /><span>Search homes</span></button></div></section>

      <section className="trust-row"><span><Icon name="check" size={17} /> Curated listings</span><span><Icon name="check" size={17} /> Clear property details</span><span><Icon name="check" size={17} /> Local expertise</span></section>

      <section id="homes" className="homes-section"><div className="section-heading"><div><p className="eyebrow">Homes to make your own</p><h2>Explore what&apos;s available</h2><p>Thoughtfully selected homes in places you&apos;ll love to be.</p></div><button className="view-all" type="button" onClick={() => { setLocation(""); setPropertyType("Any type"); setBedrooms("Any bedrooms"); setMaxPrice(""); }}>View all homes <Icon name="arrow" size={17} /></button></div><div className="filter-row"><div className="filter-chip"><span>Bedrooms</span><select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)}><option>Any bedrooms</option><option value="1">1+ bedroom</option><option value="2">2+ bedrooms</option><option value="3">3+ bedrooms</option><option value="4">4+ bedrooms</option></select></div><p>{results.length} {results.length === 1 ? "home" : "homes"} found</p></div>{results.length ? <div className="listing-grid">{results.map((property) => <PropertyCard property={property} key={property.id} saved={saved.includes(property.id)} onSave={save} onOpen={setSelected} />)}</div> : <div className="no-results"><div className="no-results-icon"><Icon name="home" /></div><h3>No exact matches yet</h3><p>Try widening your location, price or bedroom filters.</p><button type="button" className="outline-button" onClick={() => { setLocation(""); setPropertyType("Any type"); setBedrooms("Any bedrooms"); setMaxPrice(""); }}>Clear filters</button></div>}</section>

      <section id="how-it-works" className="steps-section"><div className="steps-intro"><p className="eyebrow">Simple from the start</p><h2>A clearer path to your next home.</h2><p>Whether you&apos;re moving across town or making your first investment, Campora keeps each step uncomplicated.</p><button className="text-button" type="button" onClick={runSearch}>Start exploring <span>→</span></button></div><div className="steps-list"><article><span>01</span><div className="step-icon"><Icon name="search" /></div><h3>Discover</h3><p>Search a considered collection of properties with details you can trust.</p></article><article><span>02</span><div className="step-icon"><Icon name="heart" /></div><h3>Shortlist</h3><p>Save the homes that stand out and return whenever you&apos;re ready.</p></article><article><span>03</span><div className="step-icon"><Icon name="home" /></div><h3>Make your move</h3><p>Connect directly with a verified agent and take the next step with confidence.</p></article></div></section>

      <section id="owners" className="owners-section"><div><p className="eyebrow">For owners & agents</p><h2>Your property deserves the right introduction.</h2><p>Share it with people who are actively looking, through a listing experience built to put the essentials first.</p><button type="button" className="primary-button" onClick={() => setListingOpen(true)}>List your property <Icon name="arrow" size={17} /></button></div><div className="owners-stat"><strong>Base64</strong><span>image uploads<br />to Firebase Storage</span><i><Icon name="camera" size={28} /></i></div></section>

      <footer><a className="brand" href="#top"><span className="brand-mark"><Icon name="home" size={18} /></span>campora</a><p>Making room for better moves.</p><span>© {new Date().getFullYear()} Campora</span></footer>
      {selected && <PropertyModal property={selected} saved={saved.includes(selected.id)} onSave={() => save(selected.id)} onClose={() => setSelected(null)} />}
      {listingOpen && <ListingForm onClose={() => setListingOpen(false)} onToast={setToast} />}
      {toast && <div className="toast"><Icon name="check" size={17} /> {toast}</div>}
    </main>
  );
}

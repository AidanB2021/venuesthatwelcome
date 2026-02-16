import { useState, useMemo, useEffect, useCallback } from "react";

const SEED_VENUES = [
  {
    id: "seed-1",
    name: "Naked Kitchen SF",
    neighborhood: "Fisherman's Wharf",
    address: "845 Beach St, San Francisco, CA 94109",
    capacity: 60,
    sqft: 1800,
    priceRange: "$$",
    rating: 4.7,
    reviews: 42,
    type: "Kitchen Studio",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
    tags: ["BYOB", "Chef's Kitchen", "Intimate"],
    description: "A fully equipped chef's kitchen and event space that doubles as a great meeting place. Includes stemware, plateware, and a full-service staff available upon request.",
    cateringNote: "Outside caterers and BYOB welcome. Full chef's kitchen with variety of stemware and plateware included in rental.",
    website: "https://www.nakedkitchensf.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    status: "approved",
  },
  {
    id: "seed-2",
    name: "Culinary Artistas",
    neighborhood: "Ghirardelli Square",
    address: "900 North Point St, San Francisco, CA 94109",
    capacity: 100,
    sqft: 2400,
    priceRange: "$$",
    rating: 4.8,
    reviews: 67,
    type: "Waterfront Studio",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
    tags: ["Bay Views", "Full Kitchen", "BYOB"],
    description: "A stunning 2,400 sq ft studio in Ghirardelli Square with sweeping views of the Bay and Alcatraz, abundant natural light, and a full kitchen. Movable furniture and partition wall for flexible layouts.",
    cateringNote: "BYO food and catering allowed. Cook on-site, bring your own caterer, or get connected with their recommended vendors. BYOB permitted.",
    website: "https://www.culinaryartistas.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    status: "approved",
  },
  {
    id: "seed-3",
    name: "The Box SF",
    neighborhood: "SoMa",
    address: "1069 Howard St, San Francisco, CA 94103",
    capacity: 350,
    sqft: 5000,
    priceRange: "$$$",
    rating: 4.6,
    reviews: 89,
    type: "Event Hall",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
    tags: ["Historic", "Tech Equipped", "Large Events"],
    description: "A multi-room venue with historic 338-year-old Chinese Village Gates, multiple event spaces, and full tech capabilities. Just 2 blocks from Moscone Center and Civic Center BART.",
    cateringNote: "Various catering options available. Outside catering permitted with a fee. No food or beverage minimums.",
    website: "https://theboxsf.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    status: "approved",
  },
  {
    id: "seed-4",
    name: "Strobespace",
    neighborhood: "Mission District",
    address: "Mission District, San Francisco, CA",
    capacity: 80,
    sqft: 1500,
    priceRange: "$",
    rating: 4.9,
    reviews: 112,
    type: "Loft",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    tags: ["Natural Light", "Full Kitchen", "BYOB"],
    description: "A beautiful, flexible loft with a 30 ft wall of windows, 12 ft ceilings, full kitchen, and loading dock access. Sound system, HD projector, chairs, and tables all included free.",
    cateringNote: "Outside food allowed. Full kitchen with cooking and food prep on-site. BYOB permitted.",
    website: "https://www.peerspace.com/pages/listings/58bdec7598e6b90a00d359f7",
    parking: false, wifi: true, accessible: true, kitchen: true,
    status: "approved",
  },
  {
    id: "seed-5",
    name: "Observation Post at the Presidio",
    neighborhood: "Presidio",
    address: "Presidio of San Francisco, CA 94129",
    capacity: 350,
    sqft: 5500,
    priceRange: "$$$",
    rating: 4.8,
    reviews: 94,
    type: "Historic / Outdoor",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
    tags: ["Golden Gate Views", "Outdoor", "Iconic"],
    description: "Panoramic views of the Golden Gate Bridge, Alcatraz, and Crissy Field provide a stunning backdrop. Ideal for weddings, corporate events, and celebrations in a national park setting.",
    cateringNote: "Bring your choice of caterer for full flexibility. No exclusive vendor requirements.",
    website: "https://presidio.gov/plan-an-event",
    parking: true, wifi: true, accessible: true, kitchen: false,
    status: "approved",
  },
  {
    id: "seed-6",
    name: "Manny's",
    neighborhood: "Mission District",
    address: "3092 16th St, San Francisco, CA 94103",
    capacity: 150,
    sqft: 3000,
    priceRange: "$$",
    rating: 4.7,
    reviews: 156,
    type: "Café & Event Space",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop",
    tags: ["Community Hub", "Full Kitchen", "Bookstore"],
    description: "A civic gathering space in the heart of the Mission featuring a main event area, café, bookstore, and fully equipped kitchen. Suited for corporate talks, community events, and celebrations.",
    cateringNote: "Fully equipped kitchen available for outside caterers. Flexible food and beverage arrangements.",
    website: "https://welcometomannys.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    status: "approved",
  },
  {
    id: "seed-7",
    name: "CAPITOL ART",
    neighborhood: "Mission District",
    address: "Mission District, San Francisco, CA",
    capacity: 200,
    sqft: 3700,
    priceRange: "$$$",
    rating: 4.6,
    reviews: 48,
    type: "Gallery",
    image: "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?w=600&h=400&fit=crop",
    tags: ["Art Gallery", "Immersive", "Launch Events"],
    description: "A uniquely private and awe-inspiring 3,700 sq ft gallery space perfect for launch events, keynotes, press events, panel discussions, galas, and creative gatherings.",
    cateringNote: "Outside catering welcome. Flexible vendor policy for food and beverage service.",
    website: "https://www.capitolart.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    status: "approved",
  },
  {
    id: "seed-8",
    name: "Golden Gate Club at the Presidio",
    neighborhood: "Presidio",
    address: "135 Fisher Loop, San Francisco, CA 94129",
    capacity: 300,
    sqft: 6000,
    priceRange: "$$$$",
    rating: 4.5,
    reviews: 203,
    type: "Historic Ballroom",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop",
    tags: ["Bridge Views", "Cathedral Ceilings", "Grand"],
    description: "A historic 1949 venue with floor-to-ceiling windows overlooking the Golden Gate Bridge, San Francisco Bay, and Alcatraz. Features the Ventana Ballroom, Cypress and Hawthorn ballrooms, courtyard, and balcony.",
    cateringNote: "Managed by Wedgewood Events with in-house catering, but 'Build Your Own' packages allow outside catering arrangements. Contact venue for details.",
    website: "https://presidio.gov/venues/golden-gate-club",
    parking: true, wifi: true, accessible: true, kitchen: true,
    status: "approved",
  },
  {
    id: "seed-9",
    name: "Common Space — Marina",
    neighborhood: "Marina District",
    address: "Marina District, San Francisco, CA",
    capacity: 50,
    sqft: 1200,
    priceRange: "$",
    rating: 4.7,
    reviews: 34,
    type: "Event Space",
    image: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=600&h=400&fit=crop",
    tags: ["Intimate", "Team Offsites", "Versatile"],
    description: "A beautifully designed versatile space in the Marina District, ideal for team offsites, corporate retreats, bridal showers, workshops, and networking events.",
    cateringNote: "Outside food and catering welcome. No vendor restrictions for food service.",
    website: "https://www.peerspace.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    status: "approved",
  },
  {
    id: "seed-10",
    name: "Presidio Log Cabin",
    neighborhood: "Presidio",
    address: "Presidio of San Francisco, CA 94129",
    capacity: 150,
    sqft: 3500,
    priceRange: "$$$",
    rating: 4.8,
    reviews: 78,
    type: "Rustic Lodge",
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=600&h=400&fit=crop",
    tags: ["Rustic", "Fireplace", "Forest Setting"],
    description: "A 1937 grand country lodge with fieldstone foundation, log-lined walls, Monterey Cypress beam ceilings, wagon wheel chandeliers, and an expansive front lawn with city skyline views.",
    cateringNote: "Outside catering permitted. Bring your own licensed caterer for full menu flexibility.",
    website: "https://presidio.gov/plan-an-event",
    parking: true, wifi: true, accessible: false, kitchen: true,
    status: "approved",
  },
  {
    id: "seed-11",
    name: "STMNT Studios",
    neighborhood: "SoMa",
    address: "SoMa, San Francisco, CA",
    capacity: 80,
    sqft: 1800,
    priceRange: "$$",
    rating: 4.5,
    reviews: 29,
    type: "Studio",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
    tags: ["Modern", "AV Equipped", "Holiday Parties"],
    description: "A clean, modern studio space ideal for corporate events, workshops, holiday parties, and receptions. Full AV capabilities with projector and sound system.",
    cateringNote: "Outside food allowed. No smoking or confetti. Flexible catering arrangements permitted.",
    website: "https://www.peerspace.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    status: "approved",
  },
  {
    id: "seed-12",
    name: "Jettison Creative",
    neighborhood: "SoMa",
    address: "SoMa, San Francisco, CA",
    capacity: 60,
    sqft: 1400,
    priceRange: "$",
    rating: 4.6,
    reviews: 37,
    type: "Creative Studio",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop",
    tags: ["Creative", "Kitchenette", "Music Friendly"],
    description: "A creative studio space with kitchenette, speakers, projector, TV, and microphones. DJ and amplified music welcome. Perfect for intimate parties and creative events.",
    cateringNote: "Outside food allowed. Kitchenette available. Cooking and food preparation permitted on site. BYOB with licensed vendor.",
    website: "https://www.peerspace.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    status: "approved",
  },
];

const CAPACITY_RANGES = ["Any", "Under 80", "80–200", "200+"];
const PRICE_RANGES = ["Any", "$", "$$", "$$$", "$$$$"];

// ─── Storage helpers ───
async function loadVenues() {
  try {
    const result = await window.storage.get("venueopen:venues");
    return result ? JSON.parse(result.value) : null;
  } catch { return null; }
}
async function saveVenues(venues) {
  try { await window.storage.set("venueopen:venues", JSON.stringify(venues)); }
  catch (e) { console.error("Save failed:", e); }
}
async function loadAdminPin() {
  try {
    const result = await window.storage.get("venueopen:admin-pin");
    return result ? result.value : null;
  } catch { return null; }
}
async function saveAdminPin(pin) {
  try { await window.storage.set("venueopen:admin-pin", pin); }
  catch (e) { console.error("Pin save failed:", e); }
}

// ─── Small components ───
function StarRating({ rating }) {
  return (
    <span style={{ color: "#c8a45a", fontSize: 14, letterSpacing: 1 }}>
      {"★".repeat(Math.round(rating))}
      <span style={{ color: "#d4cfc4" }}>{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

function Tag({ label, gold }) {
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", fontSize: 11,
      fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: "0.5px",
      textTransform: "uppercase",
      background: gold ? "rgba(200,164,90,0.18)" : "rgba(168,139,87,0.09)",
      color: gold ? "#8a6e20" : "#8a7450", borderRadius: 20, marginRight: 6, marginBottom: 4,
    }}>{label}</span>
  );
}

function Amenity({ icon, label, active }) {
  if (!active) return null;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: "#7a7265", marginRight: 12 }}>
      <span style={{ fontSize: 14 }}>{icon}</span> {label}
    </span>
  );
}

function Pill({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: "7px 16px", fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
      background: active ? "#2d261c" : "transparent", color: active ? "#faf6ee" : "#c8bfa8",
      border: active ? "1.5px solid #2d261c" : "1.5px solid rgba(255,255,255,0.2)",
      borderRadius: 20, cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap",
    }}>{label}</button>
  );
}

// ─── Venue Card ───
function VenueCard({ venue, index, isAdmin, onApprove, onReject }) {
  const [hovered, setHovered] = useState(false);
  const isPending = venue.status === "pending";
  const isCommunity = venue.status === "community";

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      display: "grid", gridTemplateColumns: "320px 1fr", background: "#fff", borderRadius: 6,
      overflow: "hidden",
      boxShadow: hovered ? "0 12px 40px rgba(120,100,70,0.13)" : "0 2px 12px rgba(120,100,70,0.06)",
      transition: "box-shadow 0.35s ease, transform 0.35s ease",
      transform: hovered ? "translateY(-3px)" : "translateY(0)",
      animation: `fadeSlideIn 0.5s ease ${index * 0.05}s both`,
      border: isPending ? "2px dashed #d4c49a" : "none",
    }}>
      <div style={{ position: "relative", overflow: "hidden", minHeight: 270 }}>
        <img src={venue.image} alt={venue.name} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s ease",
          transform: hovered ? "scale(1.05)" : "scale(1)",
          filter: isPending ? "grayscale(0.3)" : "none",
        }} />
        <div style={{
          position: "absolute", top: 14, left: 14, background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(8px)", padding: "5px 12px", borderRadius: 4, fontSize: 11,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 600, letterSpacing: "0.8px",
          textTransform: "uppercase", color: "#5a4e3c",
        }}>{venue.type}</div>
        <div style={{
          position: "absolute", top: 14, right: 14, background: "rgba(45,38,28,0.82)",
          backdropFilter: "blur(8px)", padding: "5px 12px", borderRadius: 4, fontSize: 13,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "#e8dcc8",
        }}>{venue.priceRange}</div>
        {(isPending || isCommunity) && (
          <div style={{
            position: "absolute", bottom: 14, left: 14,
            background: isPending ? "#e8a820" : "#4a8c5c",
            padding: "4px 12px", borderRadius: 4, fontSize: 11,
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
            letterSpacing: "0.5px", textTransform: "uppercase", color: "#fff",
          }}>{isPending ? "⏳ Pending Review" : "✦ Community Submitted"}</div>
        )}
      </div>
      <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <h3 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: 21, fontWeight: 700, color: "#2d261c", letterSpacing: "-0.3px" }}>{venue.name}</h3>
            {venue.rating && (
              <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}>
                <StarRating rating={venue.rating} />
                <div style={{ fontSize: 11, color: "#a09788", fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{venue.rating} · {venue.reviews} reviews</div>
              </div>
            )}
          </div>
          <div style={{ fontSize: 13, color: "#8a7e6e", fontFamily: "'DM Sans', sans-serif", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 14 }}>📍</span> {venue.neighborhood}, SF
            {venue.capacity ? ` · Up to ${venue.capacity} guests` : ""}
            {venue.sqft ? ` · ${venue.sqft.toLocaleString()} sq ft` : ""}
          </div>
          <p style={{ margin: "0 0 10px", fontSize: 14, lineHeight: 1.6, color: "#4a4236", fontFamily: "'Source Serif 4', Georgia, serif" }}>{venue.description}</p>
          <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 10 }}>
            {(venue.tags || []).map((t) => <Tag key={t} label={t} />)}
            {isCommunity && <Tag label="Community" gold />}
          </div>
        </div>
        <div>
          <div style={{ background: "linear-gradient(135deg, #faf6ee, #f5f0e4)", borderRadius: 6, padding: "10px 14px", marginBottom: 10, borderLeft: "3px solid #c8a45a" }}>
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1px", color: "#a08c64", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: 3 }}>🍽 Outside Catering Policy</div>
            <div style={{ fontSize: 13, color: "#5a4e3c", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>{venue.cateringNote}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              <Amenity icon="🅿️" label="Parking" active={venue.parking} />
              <Amenity icon="📶" label="Wi-Fi" active={venue.wifi} />
              <Amenity icon="♿" label="Accessible" active={venue.accessible} />
              <Amenity icon="🍳" label="Kitchen" active={venue.kitchen} />
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {isAdmin && isPending && (
                <>
                  <button onClick={() => onApprove(venue.id)} style={{ background: "#3a7d4a", color: "#fff", border: "none", borderRadius: 5, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, cursor: "pointer" }}>Approve ✓</button>
                  <button onClick={() => onReject(venue.id)} style={{ background: "#c44", color: "#fff", border: "none", borderRadius: 5, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, cursor: "pointer" }}>Remove ✗</button>
                </>
              )}
              {venue.website && (
                <a href={venue.website} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "#a08340", textDecoration: "none", borderBottom: "1px solid #d4c49a", paddingBottom: 1 }}>Visit Website →</a>
              )}
            </div>
          </div>
          {isAdmin && isPending && venue.contactEmail && (
            <div style={{ marginTop: 8, padding: "8px 12px", background: "#fff8e8", borderRadius: 4, fontSize: 12, color: "#6e5a30", fontFamily: "'DM Sans', sans-serif" }}>
              Submitted by: {venue.contactName} · {venue.contactEmail} · {new Date(venue.submittedAt).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Submit Form ───
function SubmitForm({ onClose, onSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    venueName: "", neighborhood: "", address: "", capacity: "", type: "",
    website: "", cateringPolicy: "", contactName: "", contactEmail: "",
    description: "", hasKitchen: false, hasParking: false, hasWifi: false, isAccessible: false,
  });
  const update = (f, v) => setForm((p) => ({ ...p, [f]: v }));
  const inputStyle = {
    width: "100%", boxSizing: "border-box", border: "1.5px solid #ddd5c8",
    borderRadius: 6, padding: "10px 14px", fontSize: 14,
    fontFamily: "'DM Sans', sans-serif", color: "#3d3628", outline: "none", background: "#fff",
  };
  const labelStyle = {
    display: "block", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
    color: "#5a4e3c", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 6,
  };
  const canSubmit = form.venueName && form.cateringPolicy && form.contactName && form.contactEmail;

  const handleSubmit = () => {
    if (!canSubmit) return;
    const venue = {
      id: "sub-" + Date.now(),
      name: form.venueName,
      neighborhood: form.neighborhood || "San Francisco",
      address: form.address || "San Francisco, CA",
      capacity: form.capacity ? parseInt(form.capacity) : null,
      sqft: null, priceRange: "$$", rating: null, reviews: 0,
      type: form.type || "Event Space",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
      tags: [form.type || "Event Space"].filter(Boolean),
      description: form.description || "Community-submitted venue. Details pending verification.",
      cateringNote: form.cateringPolicy,
      website: form.website || null,
      parking: form.hasParking, wifi: form.hasWifi, accessible: form.isAccessible, kitchen: form.hasKitchen,
      status: "pending",
      contactName: form.contactName, contactEmail: form.contactEmail,
      submittedAt: new Date().toISOString(),
    };
    onSubmit(venue);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(30,25,18,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, animation: "fadeIn 0.3s ease" }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ background: "#fdfaf4", borderRadius: 12, padding: "48px 40px", maxWidth: 480, width: "90%", textAlign: "center", animation: "slideUp 0.4s ease" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "#2d261c", marginBottom: 12 }}>Submission Received!</h3>
          <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: 15, color: "#6e6354", lineHeight: 1.7, marginBottom: 24 }}>
            Thank you for submitting <strong style={{ color: "#2d261c" }}>{form.venueName}</strong>.
            We'll review and verify the catering policy before listing.
            You'll hear back at <strong style={{ color: "#2d261c" }}>{form.contactEmail}</strong> within a few business days.
          </p>
          <button onClick={onClose} style={{ background: "#2d261c", color: "#faf6ee", border: "none", borderRadius: 6, padding: "12px 32px", fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, cursor: "pointer" }}>Back to Directory</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(30,25,18,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, animation: "fadeIn 0.3s ease" }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fdfaf4", borderRadius: 12, maxWidth: 620, width: "92%", maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", animation: "slideUp 0.4s ease" }}>
        <div style={{ padding: "28px 32px 20px", borderBottom: "1px solid #e8e0d2", flexShrink: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "2px", color: "#a08c64", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginBottom: 6 }}>✦ List Your Space ✦</div>
              <h2 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#2d261c" }}>Submit a Venue</h2>
              <p style={{ margin: "6px 0 0", fontSize: 14, color: "#7a6e5c", fontFamily: "'Source Serif 4', serif" }}>Know a space that welcomes outside catering? We'll verify and add it.</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, color: "#a09788", cursor: "pointer", padding: "4px 8px" }}>✕</button>
          </div>
        </div>
        <div style={{ padding: "24px 32px 32px", overflowY: "auto", flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div style={{ gridColumn: "1 / -1" }}><label style={labelStyle}>Venue Name *</label><input style={inputStyle} placeholder="e.g. The Sunset Loft" value={form.venueName} onChange={(e) => update("venueName", e.target.value)} /></div>
            <div><label style={labelStyle}>Neighborhood</label><input style={inputStyle} placeholder="e.g. Mission District" value={form.neighborhood} onChange={(e) => update("neighborhood", e.target.value)} /></div>
            <div><label style={labelStyle}>Venue Type</label><input style={inputStyle} placeholder="e.g. Loft, Garden, Gallery" value={form.type} onChange={(e) => update("type", e.target.value)} /></div>
            <div style={{ gridColumn: "1 / -1" }}><label style={labelStyle}>Full Address</label><input style={inputStyle} placeholder="Street address, San Francisco, CA" value={form.address} onChange={(e) => update("address", e.target.value)} /></div>
            <div><label style={labelStyle}>Max Capacity</label><input style={inputStyle} placeholder="e.g. 150" type="number" value={form.capacity} onChange={(e) => update("capacity", e.target.value)} /></div>
            <div><label style={labelStyle}>Website</label><input style={inputStyle} placeholder="https://..." value={form.website} onChange={(e) => update("website", e.target.value)} /></div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Outside Catering Policy *</label>
            <textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical", lineHeight: 1.5 }} placeholder="Describe the venue's policy — e.g. 'Any licensed caterer welcome, full kitchen available'" value={form.cateringPolicy} onChange={(e) => update("cateringPolicy", e.target.value)} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle}>Venue Description</label>
            <textarea style={{ ...inputStyle, minHeight: 70, resize: "vertical", lineHeight: 1.5 }} placeholder="A brief description of the space and what makes it special" value={form.description} onChange={(e) => update("description", e.target.value)} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ ...labelStyle, marginBottom: 10 }}>Amenities</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[["hasKitchen", "🍳 Kitchen"], ["hasParking", "🅿️ Parking"], ["hasWifi", "📶 Wi-Fi"], ["isAccessible", "♿ Accessible"]].map(([key, label]) => (
                <label key={key} style={{
                  display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                  color: "#3d3628", cursor: "pointer", padding: "8px 14px", borderRadius: 6,
                  background: form[key] ? "rgba(168,139,87,0.12)" : "rgba(0,0,0,0.03)",
                  border: form[key] ? "1.5px solid #c8a45a" : "1.5px solid #e0d9cc", transition: "all 0.2s",
                }}>
                  <input type="checkbox" checked={form[key]} onChange={(e) => update(key, e.target.checked)} style={{ display: "none" }} />{label}
                </label>
              ))}
            </div>
          </div>
          <div style={{ background: "#f5f0e4", borderRadius: 8, padding: "20px", marginBottom: 24 }}>
            <div style={{ ...labelStyle, marginBottom: 14, fontSize: 11 }}>Your Contact Info</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={{ ...labelStyle, fontSize: 11 }}>Name *</label><input style={inputStyle} placeholder="Your name" value={form.contactName} onChange={(e) => update("contactName", e.target.value)} /></div>
              <div><label style={{ ...labelStyle, fontSize: 11 }}>Email *</label><input style={inputStyle} placeholder="you@example.com" type="email" value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} /></div>
            </div>
          </div>
          <button onClick={handleSubmit} disabled={!canSubmit} style={{
            width: "100%", background: canSubmit ? "#2d261c" : "#c8c0b4", color: "#faf6ee", border: "none",
            borderRadius: 8, padding: "14px", fontSize: 15, fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600, cursor: canSubmit ? "pointer" : "not-allowed",
          }}>Submit Venue for Review</button>
          <p style={{ textAlign: "center", fontSize: 12, color: "#a09788", marginTop: 10, fontFamily: "'DM Sans', sans-serif" }}>
            Submissions are reviewed within 2–3 business days. We verify all catering policies.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Login ───
function AdminLogin({ onLogin, onClose }) {
  const [pin, setPin] = useState("");
  const [isSetup, setIsSetup] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadAdminPin().then((s) => { setIsSetup(!!s); setLoading(false); }); }, []);

  const handleSubmit = async () => {
    if (pin.length < 4) { setError("PIN must be at least 4 characters"); return; }
    if (!isSetup) { await saveAdminPin(pin); onLogin(); }
    else {
      const saved = await loadAdminPin();
      if (pin === saved) onLogin();
      else { setError("Incorrect PIN"); setPin(""); }
    }
  };

  if (loading) return null;

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(30,25,18,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fdfaf4", borderRadius: 12, padding: "36px 32px", maxWidth: 380, width: "90%", animation: "slideUp 0.4s ease" }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#2d261c", margin: "0 0 8px" }}>
          {isSetup ? "Admin Login" : "Set Up Admin PIN"}
        </h3>
        <p style={{ fontSize: 13, color: "#7a6e5c", fontFamily: "'DM Sans', sans-serif", marginBottom: 20 }}>
          {isSetup ? "Enter your PIN to review submissions." : "Choose a PIN to secure admin access."}
        </p>
        <input type="password" placeholder={isSetup ? "Enter PIN" : "Choose a PIN (4+ chars)"}
          value={pin} onChange={(e) => { setPin(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          style={{
            width: "100%", boxSizing: "border-box", border: error ? "1.5px solid #c44" : "1.5px solid #ddd5c8",
            borderRadius: 6, padding: "12px 14px", fontSize: 16, fontFamily: "'DM Sans', sans-serif",
            color: "#3d3628", outline: "none", marginBottom: 8, letterSpacing: "2px", textAlign: "center",
          }} />
        {error && <p style={{ fontSize: 12, color: "#c44", margin: "0 0 8px", fontFamily: "'DM Sans', sans-serif" }}>{error}</p>}
        <button onClick={handleSubmit} style={{
          width: "100%", background: "#2d261c", color: "#faf6ee", border: "none",
          borderRadius: 6, padding: "12px", fontSize: 14, fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600, cursor: "pointer", marginTop: 8,
        }}>{isSetup ? "Log In" : "Set PIN & Enter"}</button>
      </div>
    </div>
  );
}

// ─── Main App ───
export default function VenueDirectory() {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [neighborhoodFilter, setNeighborhoodFilter] = useState("All");
  const [capacityFilter, setCapacityFilter] = useState("Any");
  const [priceFilter, setPriceFilter] = useState("Any");
  const [sortBy, setSortBy] = useState("rating");
  const [showForm, setShowForm] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [viewFilter, setViewFilter] = useState("approved");

  useEffect(() => {
    (async () => {
      const stored = await loadVenues();
      if (stored && stored.length > 0) {
        const seedIds = new Set(SEED_VENUES.map((v) => v.id));
        const userSubmissions = stored.filter((v) => !seedIds.has(v.id));
        setVenues([...SEED_VENUES, ...userSubmissions]);
      } else {
        setVenues(SEED_VENUES);
      }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!loading && venues.length > 0) saveVenues(venues);
  }, [venues, loading]);

  const handleSubmit = useCallback((venue) => { setVenues((p) => [...p, venue]); }, []);
  const handleApprove = useCallback((id) => { setVenues((p) => p.map((v) => v.id === id ? { ...v, status: "community" } : v)); }, []);
  const handleReject = useCallback((id) => { setVenues((p) => p.filter((v) => v.id !== id)); }, []);

  const pendingCount = venues.filter((v) => v.status === "pending").length;

  const allNeighborhoods = useMemo(() => {
    const set = new Set(venues.map((v) => v.neighborhood));
    return ["All", ...Array.from(set).sort()];
  }, [venues]);

  const filtered = useMemo(() => {
    let results = venues.filter((v) => {
      if (viewFilter === "approved" && v.status === "pending") return false;
      if (viewFilter === "pending" && v.status !== "pending") return false;
      if (search) {
        const s = search.toLowerCase();
        if (!(v.name.toLowerCase().includes(s) || v.neighborhood.toLowerCase().includes(s) ||
          (v.tags || []).some((t) => t.toLowerCase().includes(s)) ||
          v.type.toLowerCase().includes(s) || v.description.toLowerCase().includes(s))) return false;
      }
      if (neighborhoodFilter !== "All" && v.neighborhood !== neighborhoodFilter) return false;
      if (capacityFilter === "Under 80" && v.capacity >= 80) return false;
      if (capacityFilter === "80–200" && (v.capacity < 80 || v.capacity > 200)) return false;
      if (capacityFilter === "200+" && v.capacity < 200) return false;
      if (priceFilter !== "Any" && v.priceRange !== priceFilter) return false;
      return true;
    });
    results.sort((a, b) => {
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "capacity") return (b.capacity || 0) - (a.capacity || 0);
      if (sortBy === "reviews") return (b.reviews || 0) - (a.reviews || 0);
      if (sortBy === "newest") return new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0);
      return 0;
    });
    return results;
  }, [venues, search, neighborhoodFilter, capacityFilter, priceFilter, sortBy, viewFilter]);

  const selectStyle = {
    appearance: "none",
    background: "#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238a7e6e'/%3E%3C/svg%3E\") no-repeat right 12px center",
    border: "1.5px solid #ddd5c8", borderRadius: 6, padding: "10px 32px 10px 14px",
    fontSize: 13, fontFamily: "'DM Sans', sans-serif", color: "#3d3628",
    cursor: "pointer", outline: "none", minWidth: 120,
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfaf4", fontFamily: "'DM Sans', sans-serif", color: "#7a6e5c" }}>
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 32, marginBottom: 12 }}>🍽️</div><div>Loading directory...</div></div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(175deg, #fdfaf4 0%, #f7f2e8 40%, #f0ebe0 100%)", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600;700&family=Source+Serif+4:wght@400;500;600&display=swap');
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heroFade { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        ::placeholder { color: #b8ae9c; }
        select:focus, input:focus, textarea:focus { border-color: #c8a45a !important; }
      `}</style>

      {showForm && <SubmitForm onClose={() => setShowForm(false)} onSubmit={handleSubmit} />}
      {showAdmin && !isAdmin && <AdminLogin onLogin={() => { setIsAdmin(true); setShowAdmin(false); setViewFilter("pending"); }} onClose={() => setShowAdmin(false)} />}

      {isAdmin && (
        <div style={{ background: "#2d261c", color: "#e8dcc8", padding: "10px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontWeight: 700 }}>🔑 Admin Mode</span>
            <span style={{ opacity: 0.5 }}>·</span>
            <span>{pendingCount} pending</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Pill label={`Pending (${pendingCount})`} active={viewFilter === "pending"} onClick={() => setViewFilter("pending")} />
            <Pill label="All Approved" active={viewFilter === "approved"} onClick={() => setViewFilter("approved")} />
            <button onClick={() => { setIsAdmin(false); setViewFilter("approved"); }} style={{
              background: "rgba(255,255,255,0.1)", color: "#c8bfa8", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 5, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans', sans-serif", cursor: "pointer", marginLeft: 8,
            }}>Log Out</button>
          </div>
        </div>
      )}

      <header style={{ textAlign: "center", padding: "48px 24px 36px", animation: "heroFade 0.8s ease both" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "3px", color: "#a08c64", fontWeight: 600, marginBottom: 14 }}>✦ San Francisco Venue Directory ✦</div>
        <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 46, fontWeight: 800, color: "#2d261c", margin: "0 0 12px", letterSpacing: "-1px", lineHeight: 1.15 }}>
          Venues That Welcome<br /><span style={{ color: "#a08340", fontStyle: "italic", fontWeight: 600 }}>Your Caterer</span>
        </h1>
        <p style={{ maxWidth: 560, margin: "0 auto 20px", fontSize: 16, lineHeight: 1.7, color: "#6e6354", fontFamily: "'Source Serif 4', Georgia, serif" }}>
          Discover San Francisco event spaces with open catering policies — so you can bring the food you love to the venue of your dreams.
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setShowForm(true)} style={{
            background: "#2d261c", color: "#faf6ee", border: "none", borderRadius: 8,
            padding: "12px 28px", fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, cursor: "pointer",
          }}>+ Submit a Venue</button>
          {!isAdmin && (
            <button onClick={() => setShowAdmin(true)} style={{
              background: "transparent", color: "#a09788", border: "1.5px solid #d4cfc4", borderRadius: 8,
              padding: "12px 20px", fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, cursor: "pointer",
            }}>🔑 Admin</button>
          )}
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 28px" }}>
        <div style={{ background: "#fff", borderRadius: 10, padding: "18px 22px", boxShadow: "0 2px 16px rgba(120,100,70,0.07)", display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", animation: "fadeSlideIn 0.5s ease 0.1s both" }}>
          <div style={{ position: "relative", flex: "1 1 220px" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Search venues, neighborhoods, styles…" value={search} onChange={(e) => setSearch(e.target.value)} style={{
              width: "100%", boxSizing: "border-box", border: "1.5px solid #ddd5c8",
              borderRadius: 6, padding: "10px 14px 10px 40px", fontSize: 13,
              fontFamily: "'DM Sans', sans-serif", color: "#3d3628", outline: "none",
            }} />
          </div>
          <select style={selectStyle} value={neighborhoodFilter} onChange={(e) => setNeighborhoodFilter(e.target.value)}>
            {allNeighborhoods.map((n) => <option key={n} value={n}>{n === "All" ? "All Neighborhoods" : n}</option>)}
          </select>
          <select style={selectStyle} value={capacityFilter} onChange={(e) => setCapacityFilter(e.target.value)}>
            {CAPACITY_RANGES.map((c) => <option key={c} value={c}>{c === "Any" ? "Any Capacity" : c + " guests"}</option>)}
          </select>
          <select style={selectStyle} value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
            {PRICE_RANGES.map((p) => <option key={p} value={p}>{p === "Any" ? "Any Price" : p}</option>)}
          </select>
          <select style={selectStyle} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating">Top Rated</option>
            <option value="reviews">Most Reviewed</option>
            <option value="capacity">Largest First</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 14px" }}>
        <div style={{ fontSize: 13, color: "#8a7e6e", fontWeight: 500 }}>
          {viewFilter === "pending" && isAdmin
            ? `${filtered.length} pending submission${filtered.length !== 1 ? "s" : ""} to review`
            : `Showing ${filtered.length} venue${filtered.length !== 1 ? "s" : ""} in San Francisco${search || neighborhoodFilter !== "All" || capacityFilter !== "Any" || priceFilter !== "Any" ? " matching your filters" : ""}`}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 24px", animation: "fadeSlideIn 0.5s ease both" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{viewFilter === "pending" ? "✅" : "🍽️"}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#2d261c", marginBottom: 8 }}>
                {viewFilter === "pending" ? "No pending submissions" : "No venues match your search"}
              </h3>
              <p style={{ color: "#8a7e6e", fontSize: 14, marginBottom: 20 }}>
                {viewFilter === "pending" ? "All caught up! Check back later." : "Try adjusting your filters or search terms."}
              </p>
              {viewFilter !== "pending" && (
                <button onClick={() => setShowForm(true)} style={{
                  background: "none", border: "1.5px solid #c8a45a", borderRadius: 6,
                  padding: "10px 24px", fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600, color: "#a08340", cursor: "pointer",
                }}>Know a venue? Submit it →</button>
              )}
            </div>
          ) : (
            filtered.map((venue, i) => (
              <VenueCard key={venue.id} venue={venue} index={i} isAdmin={isAdmin} onApprove={handleApprove} onReject={handleReject} />
            ))
          )}
        </div>
      </div>

      {viewFilter !== "pending" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px" }}>
          <div style={{ background: "linear-gradient(135deg, #2d261c 0%, #3d3628 100%)", borderRadius: 12, padding: "40px", textAlign: "center" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#faf6ee", margin: "0 0 10px" }}>Own or manage a venue?</h3>
            <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: 15, color: "#c8bfa8", marginBottom: 20, maxWidth: 440, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
              If your space welcomes outside caterers, get listed for free. We verify every submission.
            </p>
            <button onClick={() => setShowForm(true)} style={{
              background: "#c8a45a", color: "#2d261c", border: "none", borderRadius: 8,
              padding: "12px 28px", fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, cursor: "pointer",
            }}>Submit Your Venue</button>
          </div>
        </div>
      )}

      <footer style={{ textAlign: "center", padding: "28px 24px", borderTop: "1px solid #e4ddd0", color: "#a09788", fontSize: 12 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "#7a6e5c", fontSize: 14 }}>VenueOpen</span> — Your caterer, your choice. SF Edition. © 2026
      </footer>
    </div>
  );
}


import { useState, useMemo, useEffect, useCallback } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

// ─── Venue Data ───
function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const SEED_VENUES = [
  {
    id: "seed-1", slug: "naked-kitchen-sf",
    name: "Naked Kitchen SF",
    neighborhood: "Fisherman's Wharf",
    address: "845 Beach St, San Francisco, CA 94109",
    capacity: 60, sqft: 1800, priceRange: "$$",
    rating: 4.7, reviews: 42,
    type: "Kitchen Studio",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
    tags: ["BYOB", "Chef's Kitchen", "Intimate"],
    description: "A fully equipped chef's kitchen and event space that doubles as a great meeting place. Includes stemware, plateware, and a full-service staff available upon request.",
    fullDescription: "Naked Kitchen SF is a unique chef's kitchen and event space located near Fisherman's Wharf. The venue features a fully equipped professional kitchen with commercial-grade appliances, a wide variety of stemware and plateware included in your rental, and flexible layouts for everything from private dinners to corporate pop-ups. The space comfortably hosts up to 60 guests and includes both day and night rental blocks. Full-service staff is available upon request if you need bartenders, servers, or a cleanup crew.",
    cateringNote: "Outside caterers and BYOB welcome. Full chef's kitchen with variety of stemware and plateware included in rental.",
    cateringDetails: "Naked Kitchen has a completely open catering policy. You can bring any licensed caterer, prepare your own food using the full kitchen on-site, or request their staff to handle food service. BYOB is permitted for all events — you bring the drinks, they provide the glassware. There are no exclusivity contracts, no preferred vendor requirements, and no outside catering fees.",
    website: "https://www.nakedkitchensf.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    lat: 37.8070, lng: -122.4210,
    status: "approved",
  },
  {
    id: "seed-2", slug: "culinary-artistas",
    name: "Culinary Artistas",
    neighborhood: "Ghirardelli Square",
    address: "900 North Point St, San Francisco, CA 94109",
    capacity: 100, sqft: 2400, priceRange: "$$",
    rating: 4.8, reviews: 67,
    type: "Waterfront Studio",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=600&fit=crop",
    tags: ["Bay Views", "Full Kitchen", "BYOB"],
    description: "A stunning 2,400 sq ft studio in Ghirardelli Square with sweeping views of the Bay and Alcatraz, abundant natural light, and a full kitchen.",
    fullDescription: "Located in the heart of historic Ghirardelli Square, Culinary Artistas is a 2,400 sq ft waterfront studio with sweeping views of San Francisco Bay and Alcatraz Island. The space is flooded with natural light and features a full professional kitchen, three dining tables seating up to 35 for formal dining, comfortable lounge areas, and a movable partition wall that can divide the studio into two independent zones. The venue is run by a team of educators, chefs, and events managers who can help coordinate everything from catering referrals to cooking class add-ons for corporate team building.",
    cateringNote: "BYO food and catering allowed. Cook on-site, bring your own caterer, or get connected with their recommended vendors. BYOB permitted.",
    cateringDetails: "Culinary Artistas has one of the most flexible catering policies in San Francisco. You have three options: bring your own food and cook on-site using their full kitchen, hire any outside caterer you want, or ask their team to connect you with their network of vetted local caterers and bartenders. BYOB is fully permitted. The venue includes a cleaning staff member at the end of each event to handle dishes and trash.",
    website: "https://www.culinaryartistas.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    lat: 37.8060, lng: -122.4230,
    status: "approved",
  },
  {
    id: "seed-3", slug: "the-box-sf",
    name: "The Box SF",
    neighborhood: "SoMa",
    address: "1069 Howard St, San Francisco, CA 94103",
    capacity: 350, sqft: 5000, priceRange: "$$$",
    rating: 4.6, reviews: 89,
    type: "Event Hall",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=600&fit=crop",
    tags: ["Historic", "Tech Equipped", "Large Events"],
    description: "A multi-room venue with historic 338-year-old Chinese Village Gates, multiple event spaces, and full tech capabilities. Just 2 blocks from Moscone Center and Civic Center BART.",
    fullDescription: "The Box SF is a multi-level event venue in the SoMa district featuring a remarkable set of 338-year-old Chinese Village Gates as a centerpiece. The venue offers multiple configurable spaces including a main hall, the Gate Room with a pull-down projection screen, the Webster Suite for smaller meetings, and a hidden basement speakeasy called 'The Sipping Room' accessible through antique moving fireplaces. Located just two walkable blocks from Moscone Convention Center and easily accessible from Civic Center BART, it's an ideal space for corporate events, conferences, holiday parties, and private celebrations.",
    cateringNote: "Various catering options available. Outside catering permitted with a fee. No food or beverage minimums.",
    cateringDetails: "The Box SF offers in-house passed appetizer options and full bar packages, but outside catering is permitted for an additional fee. There are no food or beverage minimums for any booking, giving you flexibility in how you structure your event. Each booking includes an on-site Venue Manager who coordinates with your caterer for load-in via the freight elevator.",
    website: "https://theboxsf.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    lat: 37.7785, lng: -122.4108,
    status: "approved",
  },
  {
    id: "seed-4", slug: "strobespace",
    name: "Strobespace",
    neighborhood: "Mission District",
    address: "Mission District, San Francisco, CA",
    capacity: 80, sqft: 1500, priceRange: "$",
    rating: 4.9, reviews: 112,
    type: "Loft",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=600&fit=crop",
    tags: ["Natural Light", "Full Kitchen", "BYOB"],
    description: "A beautiful, flexible loft with a 30 ft wall of windows, 12 ft ceilings, full kitchen, and loading dock access.",
    fullDescription: "Strobespace is one of the Mission District's most beloved event spaces — a light-filled loft with a dramatic 30-foot wall of windows (with blackout curtains for evening events), soaring 12-foot ceilings, a full kitchen, private bathroom, and loading dock with freight elevator for easy load-in. The rental includes a sound system, HD projector, 30 chairs, multiple tables, and plenty of coffee cups and glassware at no extra cost. The neighborhood puts you steps from Tartine Bakery, Heath Ceramics, Trick Dog, and other Mission favorites.",
    cateringNote: "Outside food allowed. Full kitchen with cooking and food prep on-site. BYOB permitted.",
    cateringDetails: "Strobespace has a fully open food and beverage policy. Bring your own food, hire any caterer you like, or cook on-site using their full kitchen. BYOB is welcome — bring your own alcohol and use their provided glassware and coffee cups. There are no vendor restrictions, no outside catering fees, and no beverage minimums.",
    website: "https://www.peerspace.com/pages/listings/58bdec7598e6b90a00d359f7",
    parking: false, wifi: true, accessible: true, kitchen: true,
    lat: 37.7599, lng: -122.4148,
    status: "approved",
  },
  {
    id: "seed-5", slug: "observation-post-presidio",
    name: "Observation Post at the Presidio",
    neighborhood: "Presidio",
    address: "Presidio of San Francisco, CA 94129",
    capacity: 350, sqft: 5500, priceRange: "$$$",
    rating: 4.8, reviews: 94,
    type: "Historic / Outdoor",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=600&fit=crop",
    tags: ["Golden Gate Views", "Outdoor", "Iconic"],
    description: "Panoramic views of the Golden Gate Bridge, Alcatraz, and Crissy Field provide a stunning backdrop for weddings, corporate events, and celebrations.",
    fullDescription: "The Observation Post at the Presidio offers one of the most spectacular event settings in San Francisco. Situated within the Presidio National Park, this venue provides panoramic views of the Golden Gate Bridge, Alcatraz Island, and the windswept beauty of Crissy Field. The space accommodates up to 350 guests and works beautifully for weddings, corporate galas, fundraisers, and milestone celebrations. As part of the national park, the venue combines natural grandeur with historic significance.",
    cateringNote: "Bring your choice of caterer for full flexibility. No exclusive vendor requirements.",
    cateringDetails: "The Observation Post operates with a fully open catering policy. You may bring any licensed caterer of your choosing — there are no exclusive vendor contracts and no preferred caterer lists you're required to use. This gives you complete control over your menu, dietary accommodations, and budget. The venue provides power hookups and staging areas for your catering team.",
    website: "https://presidio.gov/plan-an-event",
    parking: true, wifi: true, accessible: true, kitchen: false,
    lat: 37.7989, lng: -122.4662,
    status: "approved",
  },
  {
    id: "seed-6", slug: "mannys",
    name: "Manny's",
    neighborhood: "Mission District",
    address: "3092 16th St, San Francisco, CA 94103",
    capacity: 150, sqft: 3000, priceRange: "$$",
    rating: 4.7, reviews: 156,
    type: "Café & Event Space",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&h=600&fit=crop",
    tags: ["Community Hub", "Full Kitchen", "Bookstore"],
    description: "A civic gathering space in the heart of the Mission featuring a main event area, café, bookstore, and fully equipped kitchen.",
    fullDescription: "Manny's is a one-of-a-kind civic gathering space in San Francisco's Mission District. Part café, part bookstore, part event venue, Manny's was built as a community hub for people to connect, discuss, and celebrate. The main event space comfortably accommodates up to 150 guests and features a fully equipped kitchen, café counter, and curated bookstore. The venue regularly hosts author talks, political forums, comedy nights, and private celebrations — and brings that same community energy to every event.",
    cateringNote: "Fully equipped kitchen available for outside caterers. Flexible food and beverage arrangements.",
    cateringDetails: "Manny's offers a fully equipped kitchen that your outside caterer can use for prep and service. The venue is flexible on food and beverage arrangements — you can work with their café team for coffee and light bites, bring in a full outside caterer, or combine both. They're happy to work with you to find the right setup for your event's needs and budget.",
    website: "https://welcometomannys.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    lat: 37.7649, lng: -122.4194,
    status: "approved",
  },
  {
    id: "seed-7", slug: "capitol-art",
    name: "CAPITOL ART",
    neighborhood: "Mission District",
    address: "Mission District, San Francisco, CA",
    capacity: 200, sqft: 3700, priceRange: "$$$",
    rating: 4.6, reviews: 48,
    type: "Gallery",
    image: "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1574958269340-fa927503f3dd?w=1200&h=600&fit=crop",
    tags: ["Art Gallery", "Immersive", "Launch Events"],
    description: "A uniquely private and awe-inspiring 3,700 sq ft gallery space perfect for launch events, keynotes, galas, and creative gatherings.",
    fullDescription: "CAPITOL ART is a 3,700 sq ft gallery space in the Mission District that doubles as one of San Francisco's most visually striking event venues. The space features rotating art installations, dramatic lighting, and an open-plan layout that transforms to fit everything from immersive product launches and press events to seated keynotes, panel discussions, and black-tie galas. Centrally located near pre- and post-event dining and nightlife, the venue provides a ready-made atmosphere that requires minimal decoration.",
    cateringNote: "Outside catering welcome. Flexible vendor policy for food and beverage service.",
    cateringDetails: "CAPITOL ART welcomes outside catering for all events. You're free to bring any licensed caterer and beverage service provider. The venue has a flexible vendor policy with no exclusivity requirements and no preferred vendor lists. Coordinate directly with the venue team on load-in logistics and kitchen/prep area access.",
    website: "https://www.capitolart.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    lat: 37.7610, lng: -122.4180,
    status: "approved",
  },
  {
    id: "seed-8", slug: "golden-gate-club-presidio",
    name: "Golden Gate Club at the Presidio",
    neighborhood: "Presidio",
    address: "135 Fisher Loop, San Francisco, CA 94129",
    capacity: 300, sqft: 6000, priceRange: "$$$$",
    rating: 4.5, reviews: 203,
    type: "Historic Ballroom",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=600&fit=crop",
    tags: ["Bridge Views", "Cathedral Ceilings", "Grand"],
    description: "A historic 1949 venue with floor-to-ceiling windows overlooking the Golden Gate Bridge, San Francisco Bay, and Alcatraz.",
    fullDescription: "Built in 1949 as the enlisted men's service club and the site of historic treaty signings, the Golden Gate Club is one of the Presidio's most iconic celebration and meeting venues. The Ventana Ballroom features two-story floor-to-ceiling windows framing views of San Francisco Bay, the Golden Gate Bridge, and Alcatraz Island, along with a 17' x 30' hardwood dance floor, an oversized fireplace, and an elevated stage. The Cypress and Hawthorn ballrooms open to a picturesque courtyard, and the venue's second-floor deck offers an elevated vantage point for cocktail hours and photos.",
    cateringNote: "Managed by Wedgewood Events with in-house catering, but 'Build Your Own' packages allow outside catering arrangements.",
    cateringDetails: "The Golden Gate Club is managed by Wedgewood Weddings & Events, which offers several tiered packages with in-house catering. However, their 'Build Your Own' package option allows you to bring in outside catering and customize your food and beverage service. Contact the venue directly to discuss outside catering arrangements, as the specifics and any associated fees may vary by event type and season.",
    website: "https://presidio.gov/venues/golden-gate-club",
    parking: true, wifi: true, accessible: true, kitchen: true,
    lat: 37.7989, lng: -122.4580,
    status: "approved",
  },
  {
    id: "seed-9", slug: "common-space-marina",
    name: "Common Space — Marina",
    neighborhood: "Marina District",
    address: "Marina District, San Francisco, CA",
    capacity: 50, sqft: 1200, priceRange: "$",
    rating: 4.7, reviews: 34,
    type: "Event Space",
    image: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=1200&h=600&fit=crop",
    tags: ["Intimate", "Team Offsites", "Versatile"],
    description: "A beautifully designed versatile space in the Marina District, ideal for team offsites, retreats, bridal showers, and workshops.",
    fullDescription: "Common Space is a beautifully designed, versatile event venue tucked in San Francisco's Marina District. The space is thoughtfully laid out with modern furniture, clean aesthetics, and a warm atmosphere that works for everything from corporate team offsites and strategy retreats to bridal showers, yoga classes, and networking events. With a capacity of up to 50 guests, it hits the sweet spot for intimate gatherings where every guest matters.",
    cateringNote: "Outside food and catering welcome. No vendor restrictions for food service.",
    cateringDetails: "Common Space has a straightforward catering policy: bring whatever food and drink you want. You can hire any caterer, order delivery, or bring homemade food. There are no vendor restrictions, no outside food fees, and no beverage minimums. The space has basic prep surfaces but no full commercial kitchen.",
    website: "https://www.peerspace.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    lat: 37.8005, lng: -122.4370,
    status: "approved",
  },
  {
    id: "seed-10", slug: "presidio-log-cabin",
    name: "Presidio Log Cabin",
    neighborhood: "Presidio",
    address: "Presidio of San Francisco, CA 94129",
    capacity: 150, sqft: 3500, priceRange: "$$$",
    rating: 4.8, reviews: 78,
    type: "Rustic Lodge",
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=1200&h=600&fit=crop",
    tags: ["Rustic", "Fireplace", "Forest Setting"],
    description: "A 1937 grand country lodge with fieldstone foundation, log-lined walls, Monterey Cypress beam ceilings, and wagon wheel chandeliers.",
    fullDescription: "The Presidio Log Cabin is a 1937-era grand lodge that served as the former non-commissioned officers' club. With a fieldstone foundation, log-lined walls, soaring ceilings supported by Monterey Cypress tree trunk beams, and giant wagon wheel chandeliers, it's one of the most distinctive event venues in San Francisco. The expansive front lawn offers open-air ceremony space with views of the San Francisco skyline and peeks of the Pacific through surrounding woods. Inside, a massive fireplace anchors a spacious dance floor, creating an atmosphere of rustic elegance.",
    cateringNote: "Outside catering permitted. Bring your own licensed caterer for full menu flexibility.",
    cateringDetails: "The Presidio Log Cabin permits outside catering for all events. You may bring any licensed caterer and have full control over your menu, service style, and beverage program. The venue has a prep kitchen area available for your catering team. Coordinate with the Presidio events team on load-in logistics and any specific requirements.",
    website: "https://presidio.gov/plan-an-event",
    parking: true, wifi: true, accessible: false, kitchen: true,
    lat: 37.7978, lng: -122.4590,
    status: "approved",
  },
  {
    id: "seed-11", slug: "stmnt-studios",
    name: "STMNT Studios",
    neighborhood: "SoMa",
    address: "SoMa, San Francisco, CA",
    capacity: 80, sqft: 1800, priceRange: "$$",
    rating: 4.5, reviews: 29,
    type: "Studio",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=600&fit=crop",
    tags: ["Modern", "AV Equipped", "Holiday Parties"],
    description: "A clean, modern studio space ideal for corporate events, workshops, holiday parties, and receptions.",
    fullDescription: "STMNT Studios is a clean, modern event space in the SoMa district designed for versatility. The studio features professional AV equipment including projectors, speakers, and TV monitors, making it well-suited for corporate presentations, product launches, workshops, and team holiday parties. The space has a contemporary aesthetic with flexible furniture arrangements and accommodates up to 80 guests.",
    cateringNote: "Outside food allowed. Flexible catering arrangements permitted.",
    cateringDetails: "STMNT Studios allows outside food for all events. You can bring any caterer, order delivery, or arrange your own food service. The venue has basic prep space but no full commercial kitchen. No smoking or confetti is permitted in the space.",
    website: "https://www.peerspace.com",
    parking: false, wifi: true, accessible: true, kitchen: false,
    lat: 37.7785, lng: -122.4000,
    status: "approved",
  },
  {
    id: "seed-12", slug: "jettison-creative",
    name: "Jettison Creative",
    neighborhood: "SoMa",
    address: "SoMa, San Francisco, CA",
    capacity: 60, sqft: 1400, priceRange: "$",
    rating: 4.6, reviews: 37,
    type: "Creative Studio",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop",
    imageLarge: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=600&fit=crop",
    tags: ["Creative", "Kitchenette", "Music Friendly"],
    description: "A creative studio space with kitchenette, speakers, projector, TV, and microphones. DJ and amplified music welcome.",
    fullDescription: "Jettison Creative is an intimate, creatively-charged studio in SoMa that punches above its weight for events. The space includes a kitchenette for food prep, a full AV setup with speakers, projector, TV, and microphones, and a policy that welcomes DJs and amplified music — making it ideal for launch parties, creative showcases, intimate celebrations, and networking events for up to 60 guests.",
    cateringNote: "Outside food allowed. Kitchenette available. Cooking and food preparation permitted on site. BYOB with licensed vendor.",
    cateringDetails: "Jettison Creative allows outside food with on-site preparation in their kitchenette. You can bring any caterer or prepare food yourself. BYOB is permitted when served by a licensed vendor. There are no vendor restrictions or outside food fees.",
    website: "https://www.peerspace.com",
    parking: false, wifi: true, accessible: true, kitchen: true,
    lat: 37.7780, lng: -122.3980,
    status: "approved",
  },
];

const CAPACITY_RANGES = ["Any", "Under 80", "80–200", "200+"];
const PRICE_RANGES = ["Any", "$", "$$", "$$$", "$$$$"];

// ─── Storage ───
async function loadVenues() {
  try { const r = await window.storage.get("venueopen:venues"); return r ? JSON.parse(r.value) : null; } catch { return null; }
}
async function saveVenues(venues) {
  try { await window.storage.set("venueopen:venues", JSON.stringify(venues)); } catch (e) { console.error("Save:", e); }
}
async function loadAdminPin() {
  try { const r = await window.storage.get("venueopen:admin-pin"); return r ? r.value : null; } catch { return null; }
}
async function saveAdminPin(pin) {
  try { await window.storage.set("venueopen:admin-pin", pin); } catch (e) { console.error("Pin:", e); }
}

// ─── Shared Components ───
function StarRating({ rating, size = 14 }) {
  return (
    <span style={{ color: "#c8a45a", fontSize: size, letterSpacing: 1 }}>
      {"★".repeat(Math.round(rating))}
      <span style={{ color: "#d4cfc4" }}>{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}
function Tag({ label, gold }) {
  return (
    <span style={{ display: "inline-block", padding: "3px 10px", fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase", background: gold ? "rgba(200,164,90,0.18)" : "rgba(168,139,87,0.09)", color: gold ? "#8a6e20" : "#8a7450", borderRadius: 20, marginRight: 6, marginBottom: 4 }}>
      {label}
    </span>
  );
}
function Amenity({ icon, label, active }) {
  if (!active) return null;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: "#7a7265", marginRight: 12 }}><span style={{ fontSize: 14 }}>{icon}</span> {label}</span>;
}
function Pill({ label, active, onClick }) {
  return <button onClick={onClick} style={{ padding: "7px 16px", fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, background: active ? "#2d261c" : "transparent", color: active ? "#faf6ee" : "#c8bfa8", border: active ? "1.5px solid #2d261c" : "1.5px solid rgba(255,255,255,0.2)", borderRadius: 20, cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap" }}>{label}</button>;
}
function PageShell({ children }) {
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
        a { text-decoration: none; }
      `}</style>
      {children}
      <footer style={{ textAlign: "center", padding: "28px 24px", borderTop: "1px solid #e4ddd0", color: "#a09788", fontSize: 12 }}>
        <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "#7a6e5c", fontSize: 14, textDecoration: "none" }}>VenueOpen</Link> — Your caterer, your choice. SF Edition. © 2026
      </footer>
    </div>
  );
}

// ─── Venue Card (for listing page) ───
function VenueCard({ venue, index, isAdmin, onApprove, onReject }) {
  const [hovered, setHovered] = useState(false);
  const isPending = venue.status === "pending";
  const isCommunity = venue.status === "community";
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ display: "grid", gridTemplateColumns: "320px 1fr", background: "#fff", borderRadius: 6, overflow: "hidden", boxShadow: hovered ? "0 12px 40px rgba(120,100,70,0.13)" : "0 2px 12px rgba(120,100,70,0.06)", transition: "box-shadow 0.35s, transform 0.35s", transform: hovered ? "translateY(-3px)" : "none", animation: `fadeSlideIn 0.5s ease ${index * 0.05}s both`, border: isPending ? "2px dashed #d4c49a" : "none" }}>
      <Link to={`/venue/${venue.slug || slugify(venue.name)}`} style={{ position: "relative", overflow: "hidden", minHeight: 270, display: "block" }}>
        <img src={venue.image} alt={venue.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s", transform: hovered ? "scale(1.05)" : "scale(1)", filter: isPending ? "grayscale(0.3)" : "none" }} />
        <div style={{ position: "absolute", top: 14, left: 14, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", padding: "5px 12px", borderRadius: 4, fontSize: 11, fontFamily: "'DM Sans'", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "#5a4e3c" }}>{venue.type}</div>
        <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(45,38,28,0.82)", backdropFilter: "blur(8px)", padding: "5px 12px", borderRadius: 4, fontSize: 13, fontFamily: "'DM Sans'", fontWeight: 600, color: "#e8dcc8" }}>{venue.priceRange}</div>
        {(isPending || isCommunity) && <div style={{ position: "absolute", bottom: 14, left: 14, background: isPending ? "#e8a820" : "#4a8c5c", padding: "4px 12px", borderRadius: 4, fontSize: 11, fontFamily: "'DM Sans'", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase", color: "#fff" }}>{isPending ? "⏳ Pending Review" : "✦ Community"}</div>}
      </Link>
      <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <Link to={`/venue/${venue.slug || slugify(venue.name)}`} style={{ textDecoration: "none" }}>
              <h3 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 21, fontWeight: 700, color: "#2d261c", letterSpacing: "-0.3px" }}>{venue.name}</h3>
            </Link>
            {venue.rating && <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}><StarRating rating={venue.rating} /><div style={{ fontSize: 11, color: "#a09788", fontFamily: "'DM Sans'", marginTop: 2 }}>{venue.rating} · {venue.reviews} reviews</div></div>}
          </div>
          <div style={{ fontSize: 13, color: "#8a7e6e", fontFamily: "'DM Sans'", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>📍 {venue.neighborhood}, SF{venue.capacity ? ` · Up to ${venue.capacity} guests` : ""}{venue.sqft ? ` · ${venue.sqft.toLocaleString()} sq ft` : ""}</div>
          <p style={{ margin: "0 0 10px", fontSize: 14, lineHeight: 1.6, color: "#4a4236", fontFamily: "'Source Serif 4', serif" }}>{venue.description}</p>
          <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 10 }}>{(venue.tags || []).map(t => <Tag key={t} label={t} />)}{isCommunity && <Tag label="Community" gold />}</div>
        </div>
        <div>
          <div style={{ background: "linear-gradient(135deg, #faf6ee, #f5f0e4)", borderRadius: 6, padding: "10px 14px", marginBottom: 10, borderLeft: "3px solid #c8a45a" }}>
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "1px", color: "#a08c64", fontFamily: "'DM Sans'", fontWeight: 600, marginBottom: 3 }}>🍽 Outside Catering Policy</div>
            <div style={{ fontSize: 13, color: "#5a4e3c", fontFamily: "'DM Sans'", lineHeight: 1.5 }}>{venue.cateringNote}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              <Amenity icon="🅿️" label="Parking" active={venue.parking} /><Amenity icon="📶" label="Wi-Fi" active={venue.wifi} /><Amenity icon="♿" label="Accessible" active={venue.accessible} /><Amenity icon="🍳" label="Kitchen" active={venue.kitchen} />
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {isAdmin && isPending && <><button onClick={() => onApprove(venue.id)} style={{ background: "#3a7d4a", color: "#fff", border: "none", borderRadius: 5, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans'", fontWeight: 600, cursor: "pointer" }}>Approve ✓</button><button onClick={() => onReject(venue.id)} style={{ background: "#c44", color: "#fff", border: "none", borderRadius: 5, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans'", fontWeight: 600, cursor: "pointer" }}>Remove ✗</button></>}
              <Link to={`/venue/${venue.slug || slugify(venue.name)}`} style={{ fontSize: 12, fontFamily: "'DM Sans'", fontWeight: 600, color: "#a08340", borderBottom: "1px solid #d4c49a", paddingBottom: 1 }}>View Details →</Link>
            </div>
          </div>
          {isAdmin && isPending && venue.contactEmail && <div style={{ marginTop: 8, padding: "8px 12px", background: "#fff8e8", borderRadius: 4, fontSize: 12, color: "#6e5a30", fontFamily: "'DM Sans'" }}>Submitted by: {venue.contactName} · {venue.contactEmail}</div>}
        </div>
      </div>
    </div>
  );
}

// ─── Individual Venue Page ───
function VenuePage({ venues }) {
  const { slug } = useParams();
  const venue = venues.find(v => (v.slug || slugify(v.name)) === slug);

  if (!venue) {
    return (
      <PageShell>
        <Helmet><title>Venue Not Found | Venues That Welcome</title></Helmet>
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#2d261c", marginBottom: 12 }}>Venue Not Found</h1>
          <p style={{ color: "#7a6e5c", fontSize: 15, marginBottom: 24 }}>We couldn't find that venue. It may have been removed or the URL may be incorrect.</p>
          <Link to="/" style={{ background: "#2d261c", color: "#faf6ee", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 600 }}>Back to Directory</Link>
        </div>
      </PageShell>
    );
  }

  const pageTitle = `${venue.name} — Event Venue with Outside Catering | ${venue.neighborhood}, SF`;
  const pageDescription = `${venue.name} in ${venue.neighborhood}, San Francisco. ${venue.capacity ? `Up to ${venue.capacity} guests.` : ""} ${venue.cateringNote} Browse catering policy, amenities, and details.`;
  const pageUrl = `https://www.venuesthatwelcome.com/venue/${venue.slug || slugify(venue.name)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: venue.name,
    description: venue.fullDescription || venue.description,
    url: pageUrl,
    image: venue.imageLarge || venue.image,
    address: {
      "@type": "PostalAddress",
      streetAddress: venue.address.split(",")[0],
      addressLocality: "San Francisco",
      addressRegion: "CA",
      addressCountry: "US",
    },
    maximumAttendeeCapacity: venue.capacity,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Outside Catering Allowed", value: true },
      venue.kitchen && { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
      venue.wifi && { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      venue.parking && { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
      venue.accessible && { "@type": "LocationFeatureSpecification", name: "Wheelchair Accessible", value: true },
    ].filter(Boolean),
    ...(venue.lat && { geo: { "@type": "GeoCoordinates", latitude: venue.lat, longitude: venue.lng } }),
  };

  return (
    <PageShell>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={venue.imageLarge || venue.image} />
        <meta property="og:type" content="place" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Back nav */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "20px 24px 0" }}>
        <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontFamily: "'DM Sans'", fontWeight: 500, color: "#8a7e6e", textDecoration: "none", padding: "8px 0" }}>
          ← Back to all venues
        </Link>
      </div>

      {/* Hero image */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "12px 24px 0" }}>
        <div style={{ borderRadius: 10, overflow: "hidden", height: 400, position: "relative", animation: "fadeSlideIn 0.5s ease both" }}>
          <img src={venue.imageLarge || venue.image} alt={venue.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", top: 20, left: 20, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", padding: "6px 14px", borderRadius: 5, fontSize: 12, fontFamily: "'DM Sans'", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "#5a4e3c" }}>{venue.type}</div>
          <div style={{ position: "absolute", top: 20, right: 20, background: "rgba(45,38,28,0.85)", backdropFilter: "blur(8px)", padding: "6px 14px", borderRadius: 5, fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 600, color: "#e8dcc8" }}>{venue.priceRange}</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 40, animation: "fadeSlideIn 0.5s ease 0.1s both" }}>
          {/* Left column */}
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 800, color: "#2d261c", margin: "0 0 8px", letterSpacing: "-0.5px" }}>{venue.name}</h1>
            <div style={{ fontSize: 15, color: "#8a7e6e", fontFamily: "'DM Sans'", marginBottom: 16, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span>📍 {venue.neighborhood}, San Francisco</span>
              {venue.capacity && <><span style={{ opacity: 0.4 }}>·</span><span>Up to {venue.capacity} guests</span></>}
              {venue.sqft && <><span style={{ opacity: 0.4 }}>·</span><span>{venue.sqft.toLocaleString()} sq ft</span></>}
            </div>
            {venue.rating && <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}><StarRating rating={venue.rating} size={18} /><span style={{ fontSize: 14, color: "#6e6354", fontFamily: "'DM Sans'" }}>{venue.rating} out of 5 · {venue.reviews} reviews</span></div>}
            <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 24 }}>{(venue.tags || []).map(t => <Tag key={t} label={t} />)}</div>

            {/* About */}
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#2d261c", margin: "0 0 12px" }}>About This Venue</h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#4a4236", fontFamily: "'Source Serif 4', serif", marginBottom: 32 }}>{venue.fullDescription || venue.description}</p>

            {/* Catering */}
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#2d261c", margin: "0 0 12px" }}>Outside Catering Policy</h2>
            <div style={{ background: "linear-gradient(135deg, #faf6ee, #f5f0e4)", borderRadius: 8, padding: "20px 24px", borderLeft: "4px solid #c8a45a", marginBottom: 32 }}>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "#4a4236", fontFamily: "'Source Serif 4', serif", margin: 0 }}>{venue.cateringDetails || venue.cateringNote}</p>
            </div>

            {/* Map */}
            {venue.lat && (
              <>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#2d261c", margin: "0 0 12px" }}>Location</h2>
                <div style={{ borderRadius: 8, overflow: "hidden", marginBottom: 32, border: "1px solid #e4ddd0" }}>
                  <iframe
                    title={`Map of ${venue.name}`}
                    width="100%" height="300" style={{ border: 0 }}
                    loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${venue.lat},${venue.lng}&z=15&output=embed`}
                  />
                </div>
              </>
            )}
          </div>

          {/* Right sidebar */}
          <div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "24px", boxShadow: "0 2px 16px rgba(120,100,70,0.08)", position: "sticky", top: 24 }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#2d261c", margin: "0 0 16px" }}>Venue Details</h3>

              {[
                ["📍", "Address", venue.address],
                ["👥", "Capacity", venue.capacity ? `Up to ${venue.capacity} guests` : null],
                ["📐", "Size", venue.sqft ? `${venue.sqft.toLocaleString()} sq ft` : null],
                ["💰", "Price Range", venue.priceRange],
                ["🏷️", "Type", venue.type],
              ].filter(([,,v]) => v).map(([icon, label, value]) => (
                <div key={label} style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{icon}</span>
                  <div><div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#a09788", fontFamily: "'DM Sans'", marginBottom: 2 }}>{label}</div><div style={{ fontSize: 14, color: "#3d3628", fontFamily: "'DM Sans'" }}>{value}</div></div>
                </div>
              ))}

              <div style={{ borderTop: "1px solid #e8e0d2", margin: "16px 0", paddingTop: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#a09788", fontFamily: "'DM Sans'", marginBottom: 10 }}>Amenities</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    ["🍳", "Kitchen", venue.kitchen],
                    ["🅿️", "Parking", venue.parking],
                    ["📶", "Wi-Fi", venue.wifi],
                    ["♿", "Wheelchair Accessible", venue.accessible],
                  ].map(([icon, label, active]) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: active ? "#3d3628" : "#c8c0b4", fontFamily: "'DM Sans'" }}>
                      <span style={{ fontSize: 16 }}>{icon}</span>
                      <span style={{ textDecoration: active ? "none" : "line-through" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {venue.website && (
                <a href={venue.website} target="_blank" rel="noopener noreferrer" style={{ display: "block", textAlign: "center", background: "#2d261c", color: "#faf6ee", padding: "14px", borderRadius: 8, fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 600, marginTop: 20, letterSpacing: "0.3px" }}>
                  Visit Venue Website →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

// ─── Submit Form ───
function SubmitForm({ onClose, onSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ venueName: "", neighborhood: "", address: "", capacity: "", type: "", website: "", cateringPolicy: "", contactName: "", contactEmail: "", description: "", hasKitchen: false, hasParking: false, hasWifi: false, isAccessible: false });
  const update = (f, v) => setForm(p => ({ ...p, [f]: v }));
  const inputStyle = { width: "100%", boxSizing: "border-box", border: "1.5px solid #ddd5c8", borderRadius: 6, padding: "10px 14px", fontSize: 14, fontFamily: "'DM Sans'", color: "#3d3628", outline: "none", background: "#fff" };
  const labelStyle = { display: "block", fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans'", color: "#5a4e3c", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 6 };
  const canSubmit = form.venueName && form.cateringPolicy && form.contactName && form.contactEmail;
  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({
      id: "sub-" + Date.now(), slug: slugify(form.venueName), name: form.venueName, neighborhood: form.neighborhood || "San Francisco", address: form.address || "San Francisco, CA", capacity: form.capacity ? parseInt(form.capacity) : null, sqft: null, priceRange: "$$", rating: null, reviews: 0, type: form.type || "Event Space",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop", tags: [form.type || "Event Space"].filter(Boolean), description: form.description || "Community-submitted venue. Details pending verification.", cateringNote: form.cateringPolicy, cateringDetails: form.cateringPolicy, website: form.website || null,
      parking: form.hasParking, wifi: form.hasWifi, accessible: form.isAccessible, kitchen: form.hasKitchen, status: "pending", contactName: form.contactName, contactEmail: form.contactEmail, submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  };
  if (submitted) return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(30,25,18,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, animation: "fadeIn 0.3s" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fdfaf4", borderRadius: 12, padding: "48px 40px", maxWidth: 480, width: "90%", textAlign: "center", animation: "slideUp 0.4s" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "#2d261c", marginBottom: 12 }}>Submission Received!</h3>
        <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: 15, color: "#6e6354", lineHeight: 1.7, marginBottom: 24 }}>Thank you for submitting <strong style={{ color: "#2d261c" }}>{form.venueName}</strong>. We'll verify and add it to the directory.</p>
        <button onClick={onClose} style={{ background: "#2d261c", color: "#faf6ee", border: "none", borderRadius: 6, padding: "12px 32px", fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 600, cursor: "pointer" }}>Back to Directory</button>
      </div>
    </div>
  );
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(30,25,18,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, animation: "fadeIn 0.3s" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fdfaf4", borderRadius: 12, maxWidth: 620, width: "92%", maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", animation: "slideUp 0.4s" }}>
        <div style={{ padding: "28px 32px 20px", borderBottom: "1px solid #e8e0d2", flexShrink: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "2px", color: "#a08c64", fontFamily: "'DM Sans'", fontWeight: 600, marginBottom: 6 }}>✦ List Your Space ✦</div>
              <h2 style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#2d261c" }}>Submit a Venue</h2>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, color: "#a09788", cursor: "pointer", padding: "4px 8px" }}>✕</button>
          </div>
        </div>
        <div style={{ padding: "24px 32px 32px", overflowY: "auto", flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div style={{ gridColumn: "1 / -1" }}><label style={labelStyle}>Venue Name *</label><input style={inputStyle} placeholder="e.g. The Sunset Loft" value={form.venueName} onChange={e => update("venueName", e.target.value)} /></div>
            <div><label style={labelStyle}>Neighborhood</label><input style={inputStyle} placeholder="e.g. Mission District" value={form.neighborhood} onChange={e => update("neighborhood", e.target.value)} /></div>
            <div><label style={labelStyle}>Venue Type</label><input style={inputStyle} placeholder="e.g. Loft, Garden" value={form.type} onChange={e => update("type", e.target.value)} /></div>
            <div style={{ gridColumn: "1 / -1" }}><label style={labelStyle}>Full Address</label><input style={inputStyle} placeholder="Street, San Francisco, CA" value={form.address} onChange={e => update("address", e.target.value)} /></div>
            <div><label style={labelStyle}>Max Capacity</label><input style={inputStyle} placeholder="e.g. 150" type="number" value={form.capacity} onChange={e => update("capacity", e.target.value)} /></div>
            <div><label style={labelStyle}>Website</label><input style={inputStyle} placeholder="https://..." value={form.website} onChange={e => update("website", e.target.value)} /></div>
          </div>
          <div style={{ marginBottom: 20 }}><label style={labelStyle}>Outside Catering Policy *</label><textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical", lineHeight: 1.5 }} placeholder="Describe the venue's policy" value={form.cateringPolicy} onChange={e => update("cateringPolicy", e.target.value)} /></div>
          <div style={{ marginBottom: 20 }}><label style={labelStyle}>Description</label><textarea style={{ ...inputStyle, minHeight: 70, resize: "vertical", lineHeight: 1.5 }} placeholder="Brief description" value={form.description} onChange={e => update("description", e.target.value)} /></div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ ...labelStyle, marginBottom: 10 }}>Amenities</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[["hasKitchen", "🍳 Kitchen"], ["hasParking", "🅿️ Parking"], ["hasWifi", "📶 Wi-Fi"], ["isAccessible", "♿ Accessible"]].map(([key, label]) => (
                <label key={key} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontFamily: "'DM Sans'", color: "#3d3628", cursor: "pointer", padding: "8px 14px", borderRadius: 6, background: form[key] ? "rgba(168,139,87,0.12)" : "rgba(0,0,0,0.03)", border: form[key] ? "1.5px solid #c8a45a" : "1.5px solid #e0d9cc", transition: "all 0.2s" }}>
                  <input type="checkbox" checked={form[key]} onChange={e => update(key, e.target.checked)} style={{ display: "none" }} />{label}
                </label>
              ))}
            </div>
          </div>
          <div style={{ background: "#f5f0e4", borderRadius: 8, padding: "20px", marginBottom: 24 }}>
            <div style={{ ...labelStyle, marginBottom: 14, fontSize: 11 }}>Contact Info</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={{ ...labelStyle, fontSize: 11 }}>Name *</label><input style={inputStyle} placeholder="Your name" value={form.contactName} onChange={e => update("contactName", e.target.value)} /></div>
              <div><label style={{ ...labelStyle, fontSize: 11 }}>Email *</label><input style={inputStyle} placeholder="you@example.com" type="email" value={form.contactEmail} onChange={e => update("contactEmail", e.target.value)} /></div>
            </div>
          </div>
          <button onClick={handleSubmit} disabled={!canSubmit} style={{ width: "100%", background: canSubmit ? "#2d261c" : "#c8c0b4", color: "#faf6ee", border: "none", borderRadius: 8, padding: "14px", fontSize: 15, fontFamily: "'DM Sans'", fontWeight: 600, cursor: canSubmit ? "pointer" : "not-allowed" }}>Submit Venue for Review</button>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Login ───
function AdminLogin({ onLogin, onClose }) {
  const [pin, setPin] = useState(""); const [isSetup, setIsSetup] = useState(false); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { loadAdminPin().then(s => { setIsSetup(!!s); setLoading(false); }); }, []);
  const handleSubmit = async () => {
    if (pin.length < 4) { setError("PIN must be at least 4 characters"); return; }
    if (!isSetup) { await saveAdminPin(pin); onLogin(); } else { const saved = await loadAdminPin(); if (pin === saved) onLogin(); else { setError("Incorrect PIN"); setPin(""); } }
  };
  if (loading) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(30,25,18,0.55)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fdfaf4", borderRadius: 12, padding: "36px 32px", maxWidth: 380, width: "90%", animation: "slideUp 0.4s" }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#2d261c", margin: "0 0 8px" }}>{isSetup ? "Admin Login" : "Set Up Admin PIN"}</h3>
        <p style={{ fontSize: 13, color: "#7a6e5c", fontFamily: "'DM Sans'", marginBottom: 20 }}>{isSetup ? "Enter your PIN to review submissions." : "Choose a PIN to secure admin access."}</p>
        <input type="password" placeholder={isSetup ? "Enter PIN" : "Choose a PIN"} value={pin} onChange={e => { setPin(e.target.value); setError(""); }} onKeyDown={e => e.key === "Enter" && handleSubmit()} style={{ width: "100%", boxSizing: "border-box", border: error ? "1.5px solid #c44" : "1.5px solid #ddd5c8", borderRadius: 6, padding: "12px 14px", fontSize: 16, fontFamily: "'DM Sans'", color: "#3d3628", outline: "none", marginBottom: 8, letterSpacing: "2px", textAlign: "center" }} />
        {error && <p style={{ fontSize: 12, color: "#c44", margin: "0 0 8px", fontFamily: "'DM Sans'" }}>{error}</p>}
        <button onClick={handleSubmit} style={{ width: "100%", background: "#2d261c", color: "#faf6ee", border: "none", borderRadius: 6, padding: "12px", fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 600, cursor: "pointer", marginTop: 8 }}>{isSetup ? "Log In" : "Set PIN & Enter"}</button>
      </div>
    </div>
  );
}

// ─── Directory Page ───
function DirectoryPage({ venues, isAdmin, showForm, setShowForm, showAdmin, setShowAdmin, setIsAdmin, handleSubmit, handleApprove, handleReject, viewFilter, setViewFilter }) {
  const [search, setSearch] = useState("");
  const [neighborhoodFilter, setNeighborhoodFilter] = useState("All");
  const [capacityFilter, setCapacityFilter] = useState("Any");
  const [priceFilter, setPriceFilter] = useState("Any");
  const [sortBy, setSortBy] = useState("rating");
  const pendingCount = venues.filter(v => v.status === "pending").length;
  const allNeighborhoods = useMemo(() => { const s = new Set(venues.map(v => v.neighborhood)); return ["All", ...Array.from(s).sort()]; }, [venues]);

  const filtered = useMemo(() => {
    let r = venues.filter(v => {
      if (viewFilter === "approved" && v.status === "pending") return false;
      if (viewFilter === "pending" && v.status !== "pending") return false;
      if (search) { const s = search.toLowerCase(); if (!(v.name.toLowerCase().includes(s) || v.neighborhood.toLowerCase().includes(s) || (v.tags || []).some(t => t.toLowerCase().includes(s)) || v.type.toLowerCase().includes(s) || v.description.toLowerCase().includes(s))) return false; }
      if (neighborhoodFilter !== "All" && v.neighborhood !== neighborhoodFilter) return false;
      if (capacityFilter === "Under 80" && v.capacity >= 80) return false;
      if (capacityFilter === "80–200" && (v.capacity < 80 || v.capacity > 200)) return false;
      if (capacityFilter === "200+" && v.capacity < 200) return false;
      if (priceFilter !== "Any" && v.priceRange !== priceFilter) return false;
      return true;
    });
    r.sort((a, b) => { if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0); if (sortBy === "capacity") return (b.capacity || 0) - (a.capacity || 0); if (sortBy === "reviews") return (b.reviews || 0) - (a.reviews || 0); if (sortBy === "newest") return new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0); return 0; });
    return r;
  }, [venues, search, neighborhoodFilter, capacityFilter, priceFilter, sortBy, viewFilter]);

  const selectStyle = { appearance: "none", background: "#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238a7e6e'/%3E%3C/svg%3E\") no-repeat right 12px center", border: "1.5px solid #ddd5c8", borderRadius: 6, padding: "10px 32px 10px 14px", fontSize: 13, fontFamily: "'DM Sans'", color: "#3d3628", cursor: "pointer", outline: "none", minWidth: 120 };

  return (
    <PageShell>
      <Helmet>
        <title>Venues That Welcome — San Francisco Event Spaces with Outside Catering</title>
        <meta name="description" content="Find San Francisco event venues that let you bring your own caterer. Browse 50+ verified spaces — lofts, gardens, ballrooms, galleries — all with open catering policies." />
        <link rel="canonical" href="https://www.venuesthatwelcome.com/" />
      </Helmet>

      {showForm && <SubmitForm onClose={() => setShowForm(false)} onSubmit={handleSubmit} />}
      {showAdmin && !isAdmin && <AdminLogin onLogin={() => { setIsAdmin(true); setShowAdmin(false); setViewFilter("pending"); }} onClose={() => setShowAdmin(false)} />}

      {isAdmin && (
        <div style={{ background: "#2d261c", color: "#e8dcc8", padding: "10px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'DM Sans'", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}><span style={{ fontWeight: 700 }}>🔑 Admin</span><span style={{ opacity: 0.5 }}>·</span><span>{pendingCount} pending</span></div>
          <div style={{ display: "flex", gap: 8 }}>
            <Pill label={`Pending (${pendingCount})`} active={viewFilter === "pending"} onClick={() => setViewFilter("pending")} />
            <Pill label="All Approved" active={viewFilter === "approved"} onClick={() => setViewFilter("approved")} />
            <button onClick={() => { setIsAdmin(false); setViewFilter("approved"); }} style={{ background: "rgba(255,255,255,0.1)", color: "#c8bfa8", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 5, padding: "6px 14px", fontSize: 12, fontFamily: "'DM Sans'", cursor: "pointer", marginLeft: 8 }}>Log Out</button>
          </div>
        </div>
      )}

      <header style={{ textAlign: "center", padding: "48px 24px 36px", animation: "heroFade 0.8s ease both" }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "3px", color: "#a08c64", fontWeight: 600, marginBottom: 14 }}>✦ San Francisco Venue Directory ✦</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 46, fontWeight: 800, color: "#2d261c", margin: "0 0 12px", letterSpacing: "-1px", lineHeight: 1.15 }}>Venues That Welcome<br /><span style={{ color: "#a08340", fontStyle: "italic", fontWeight: 600 }}>Your Caterer</span></h1>
        <p style={{ maxWidth: 560, margin: "0 auto 20px", fontSize: 16, lineHeight: 1.7, color: "#6e6354", fontFamily: "'Source Serif 4', serif" }}>Discover San Francisco event spaces with open catering policies — so you can bring the food you love to the venue of your dreams.</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setShowForm(true)} style={{ background: "#2d261c", color: "#faf6ee", border: "none", borderRadius: 8, padding: "12px 28px", fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 600, cursor: "pointer" }}>+ Submit a Venue</button>
          {!isAdmin && <button onClick={() => setShowAdmin(true)} style={{ background: "transparent", color: "#a09788", border: "1.5px solid #d4cfc4", borderRadius: 8, padding: "12px 20px", fontSize: 13, fontFamily: "'DM Sans'", fontWeight: 500, cursor: "pointer" }}>🔑 Admin</button>}
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 28px" }}>
        <div style={{ background: "#fff", borderRadius: 10, padding: "18px 22px", boxShadow: "0 2px 16px rgba(120,100,70,0.07)", display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", animation: "fadeSlideIn 0.5s ease 0.1s both" }}>
          <div style={{ position: "relative", flex: "1 1 220px" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Search venues, neighborhoods, styles…" value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", boxSizing: "border-box", border: "1.5px solid #ddd5c8", borderRadius: 6, padding: "10px 14px 10px 40px", fontSize: 13, fontFamily: "'DM Sans'", color: "#3d3628", outline: "none" }} />
          </div>
          <select style={selectStyle} value={neighborhoodFilter} onChange={e => setNeighborhoodFilter(e.target.value)}>{allNeighborhoods.map(n => <option key={n} value={n}>{n === "All" ? "All Neighborhoods" : n}</option>)}</select>
          <select style={selectStyle} value={capacityFilter} onChange={e => setCapacityFilter(e.target.value)}>{CAPACITY_RANGES.map(c => <option key={c} value={c}>{c === "Any" ? "Any Capacity" : c + " guests"}</option>)}</select>
          <select style={selectStyle} value={priceFilter} onChange={e => setPriceFilter(e.target.value)}>{PRICE_RANGES.map(p => <option key={p} value={p}>{p === "Any" ? "Any Price" : p}</option>)}</select>
          <select style={selectStyle} value={sortBy} onChange={e => setSortBy(e.target.value)}><option value="rating">Top Rated</option><option value="reviews">Most Reviewed</option><option value="capacity">Largest First</option><option value="newest">Newest First</option></select>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 14px" }}>
        <div style={{ fontSize: 13, color: "#8a7e6e", fontWeight: 500 }}>
          {viewFilter === "pending" && isAdmin ? `${filtered.length} pending submission${filtered.length !== 1 ? "s" : ""}` : `Showing ${filtered.length} venue${filtered.length !== 1 ? "s" : ""} in San Francisco${search || neighborhoodFilter !== "All" || capacityFilter !== "Any" || priceFilter !== "Any" ? " matching your filters" : ""}`}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 24px", animation: "fadeSlideIn 0.5s ease both" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{viewFilter === "pending" ? "✅" : "🍽️"}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#2d261c", marginBottom: 8 }}>{viewFilter === "pending" ? "No pending submissions" : "No venues match"}</h3>
              <p style={{ color: "#8a7e6e", fontSize: 14, marginBottom: 20 }}>{viewFilter === "pending" ? "All caught up!" : "Try adjusting your filters."}</p>
            </div>
          ) : filtered.map((v, i) => <VenueCard key={v.id} venue={v} index={i} isAdmin={isAdmin} onApprove={handleApprove} onReject={handleReject} />)}
        </div>
      </div>

      {viewFilter !== "pending" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px" }}>
          <div style={{ background: "linear-gradient(135deg, #2d261c, #3d3628)", borderRadius: 12, padding: "40px", textAlign: "center" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#faf6ee", margin: "0 0 10px" }}>Own or manage a venue?</h3>
            <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: 15, color: "#c8bfa8", marginBottom: 20, maxWidth: 440, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>If your space welcomes outside caterers, get listed for free.</p>
            <button onClick={() => setShowForm(true)} style={{ background: "#c8a45a", color: "#2d261c", border: "none", borderRadius: 8, padding: "12px 28px", fontSize: 14, fontFamily: "'DM Sans'", fontWeight: 700, cursor: "pointer" }}>Submit Your Venue</button>
          </div>
        </div>
      )}
    </PageShell>
  );
}

// ─── Main App ───
export default function App() {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [viewFilter, setViewFilter] = useState("approved");

  useEffect(() => {
    (async () => {
      const stored = await loadVenues();
      if (stored && stored.length > 0) {
        const seedIds = new Set(SEED_VENUES.map(v => v.id));
        const userSubs = stored.filter(v => !seedIds.has(v.id));
        setVenues([...SEED_VENUES, ...userSubs]);
      } else { setVenues(SEED_VENUES); }
      setLoading(false);
    })();
  }, []);

  useEffect(() => { if (!loading && venues.length > 0) saveVenues(venues); }, [venues, loading]);

  const handleSubmit = useCallback(v => setVenues(p => [...p, v]), []);
  const handleApprove = useCallback(id => setVenues(p => p.map(v => v.id === id ? { ...v, status: "community" } : v)), []);
  const handleReject = useCallback(id => setVenues(p => p.filter(v => v.id !== id)), []);

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfaf4", fontFamily: "'DM Sans'", color: "#7a6e5c" }}>
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 32, marginBottom: 12 }}>🍽️</div><div>Loading directory...</div></div>
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={
        <DirectoryPage venues={venues} isAdmin={isAdmin} showForm={showForm} setShowForm={setShowForm}
          showAdmin={showAdmin} setShowAdmin={setShowAdmin} setIsAdmin={setIsAdmin}
          handleSubmit={handleSubmit} handleApprove={handleApprove} handleReject={handleReject}
          viewFilter={viewFilter} setViewFilter={setViewFilter} />
      } />
      <Route path="/venue/:slug" element={<VenuePage venues={venues} />} />
    </Routes>
  );
}


import { useState } from "react";

const WA_NUMBER = "255000000000"; // replace with real WhatsApp number
const WA_LINK = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

const NAV = ["Home", "Menu", "Gallery", "About", "Order"];

const MENU = [
  {
    cat: "🎂 Celebration Cakes",
    items: [
      { name: "Classic Vanilla Dream", desc: "Moist vanilla sponge, whipped cream, fresh berries", price: "TZS 35,000", tag: "Bestseller" },
      { name: "Rich Chocolate Fudge", desc: "Triple-layer chocolate cake, ganache drizzle, gold dust", price: "TZS 40,000", tag: "Popular" },
      { name: "Zanzibar Spice Cake", desc: "Cardamom & cinnamon sponge, rosewater cream frosting", price: "TZS 42,000", tag: "Signature" },
      { name: "Strawberry Bliss", desc: "Light sponge, fresh strawberry compote, chantilly cream", price: "TZS 38,000", tag: "" },
    ],
  },
  {
    cat: "🧁 Cupcakes & Bites",
    items: [
      { name: "Mini Cupcake Box (12)", desc: "Assorted flavours — vanilla, chocolate, lemon & red velvet", price: "TZS 22,000", tag: "Great Gift" },
      { name: "Red Velvet Bites", desc: "Bite-sized red velvet with cream cheese frosting, per dozen", price: "TZS 18,000", tag: "" },
      { name: "Coconut Macaroons", desc: "Toasted coconut, dipped in dark chocolate", price: "TZS 14,000", tag: "New" },
      { name: "Lemon Drizzle Slices", desc: "Zesty lemon cake, sweet glaze, candied peel — per slice", price: "TZS 5,500", tag: "" },
    ],
  },
  {
    cat: "💍 Custom & Wedding",
    items: [
      { name: "Wedding Cake (Tiered)", desc: "2–5 tiers, custom flavours & decoration, consultation included", price: "From TZS 180,000", tag: "Custom" },
      { name: "Engagement Cake", desc: "Personalised design, fondant flowers, gold leaf detail", price: "From TZS 65,000", tag: "Custom" },
      { name: "Birthday Cake (Custom)", desc: "Any theme, hand-painted or fondant, feeds 10–30 people", price: "From TZS 50,000", tag: "Custom" },
      { name: "Corporate Cake Box", desc: "Branded cake + bite assortment for events and meetings", price: "From TZS 85,000", tag: "Events" },
    ],
  },
];

const GALLERY = [
  { emoji: "🎂", label: "Rose Gold Wedding Tier", cat: "Wedding" },
  { emoji: "🌸", label: "Floral Fondant Cake", cat: "Celebration" },
  { emoji: "🧁", label: "Gold Dusted Cupcakes", cat: "Cupcakes" },
  { emoji: "🍰", label: "Zanzibar Spice Stack", cat: "Signature" },
  { emoji: "💫", label: "Ombre Buttercream", cat: "Celebration" },
  { emoji: "🎀", label: "Pink Engagement Cake", cat: "Engagement" },
  { emoji: "🍫", label: "Chocolate Drip Tower", cat: "Celebration" },
  { emoji: "🌴", label: "Tropical Fruit Cake", cat: "Seasonal" },
];

const TESTIMONIALS = [
  { name: "Amina H.", loc: "Stone Town, Zanzibar", text: "Warda made our wedding cake exactly as we dreamed. Every guest was asking where it came from — truly magical!", stars: 5 },
  { name: "Khalid M.", loc: "Mtopepo, Zanzibar", text: "Ordered cupcakes for my daughter's birthday. They were gorgeous and tasted even better than they looked!", stars: 5 },
  { name: "Fatuma R.", loc: "Nungwi, Zanzibar", text: "The Zanzibar Spice Cake is out of this world — you can taste the love in every bite. My whole family loved it.", stars: 5 },
];

const COLORS = {
  rose: "#c0566e",
  roseLight: "#f7e4ea",
  roseMid: "#e8a0b0",
  gold: "#b5883a",
  goldLight: "#f9f0dd",
  cream: "#fdf6f0",
  dark: "#2c1a20",
  text: "#4a2c35",
  muted: "#9a7480",
};

function Stars({ n }) {
  return <span style={{ color: COLORS.gold, fontSize: 15 }}>{"★".repeat(n)}</span>;
}

function WaButton({ msg, label, style = {} }) {
  return (
    <a
      href={WA_LINK(msg)}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "#25D366", color: "#fff",
        padding: "12px 24px", borderRadius: 50, fontWeight: 700,
        fontSize: 15, textDecoration: "none", cursor: "pointer",
        boxShadow: "0 4px 14px rgba(37,211,102,0.35)",
        transition: "transform 0.15s",
        ...style,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {label}
    </a>
  );
}

export default function WardaCake() {
  const [activeNav, setActiveNav] = useState("Home");
  const [activeCat, setActiveCat] = useState(0);
  const [orderItem, setOrderItem] = useState("");

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: COLORS.cream, color: COLORS.dark, minHeight: "100vh" }}>

      {/* FLOATING WHATSAPP BUTTON */}
      <a href={WA_LINK("Hi Warda! I'd like to place an order 🎂")} target="_blank" rel="noopener noreferrer"
        style={{ position: "fixed", bottom: 28, right: 28, zIndex: 999, width: 58, height: 58, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,0.45)", textDecoration: "none" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* TOP BAR */}
      <div style={{ background: COLORS.rose, color: "#fff", textAlign: "center", fontSize: 13, padding: "7px 16px", letterSpacing: 0.5 }}>
        📍 Mtopepo, Zanzibar &nbsp;·&nbsp; Order via WhatsApp: <strong>+255 000 000 000</strong> &nbsp;·&nbsp; Open Daily 8 AM – 8 PM
      </div>

      {/* NAV */}
      <header style={{ background: "#fff", borderBottom: `2px solid ${COLORS.roseLight}`, position: "sticky", top: 0, zIndex: 100, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontSize: 36 }}>🎂</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 20, color: COLORS.rose, letterSpacing: 0.5, fontFamily: "'Georgia', serif" }}>Warda</div>
            <div style={{ fontSize: 11, color: COLORS.muted, marginTop: -3, fontFamily: "system-ui, sans-serif", letterSpacing: 2, textTransform: "uppercase" }}>Cake & Bites</div>
          </div>
        </div>
        <nav style={{ display: "flex", gap: 4 }}>
          {NAV.map(link => (
            <button key={link} onClick={() => setActiveNav(link)} style={{ background: activeNav === link ? COLORS.roseLight : "transparent", color: activeNav === link ? COLORS.rose : COLORS.text, border: "none", padding: "8px 18px", borderRadius: 50, cursor: "pointer", fontWeight: activeNav === link ? 700 : 400, fontSize: 14, fontFamily: "system-ui, sans-serif", transition: "all 0.2s" }}>
              {link}
            </button>
          ))}
        </nav>
        <WaButton msg="Hi Warda! I'd like to place an order 🎂" label="Order on WhatsApp" />
      </header>

      {/* HERO */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.roseLight} 0%, #fdf0f4 50%, ${COLORS.goldLight} 100%)`, padding: "80px 32px", position: "relative", overflow: "hidden" }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -40, right: 80, width: 320, height: 320, borderRadius: "50%", background: "rgba(192,86,110,0.07)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: 40, width: 200, height: 200, borderRadius: "50%", background: "rgba(181,136,58,0.08)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-block", background: COLORS.rose, color: "#fff", fontSize: 12, fontWeight: 600, padding: "5px 16px", borderRadius: 50, marginBottom: 20, letterSpacing: 1.5, fontFamily: "system-ui", textTransform: "uppercase" }}>
              Mtopepo · Zanzibar
            </div>
            <h1 style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.1, margin: "0 0 18px", color: COLORS.dark, fontFamily: "Georgia, serif" }}>
              Baked with Love,<br />
              <span style={{ color: COLORS.rose }}>Made for Your</span><br />
              Special Moments.
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: COLORS.muted, marginBottom: 36, maxWidth: 440, fontFamily: "system-ui, sans-serif" }}>
              Handcrafted cakes, cupcakes & sweet bites made fresh daily in Zanzibar. From intimate birthdays to grand weddings — we bake your story.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <WaButton msg="Hi! I want to order a cake from Warda Cake & Bites 🎂" label="Order Now on WhatsApp" />
              <a href="#menu" style={{ display: "inline-block", background: "transparent", color: COLORS.rose, border: `2px solid ${COLORS.rose}`, padding: "12px 24px", borderRadius: 50, fontWeight: 600, fontSize: 15, textDecoration: "none", fontFamily: "system-ui" }}>
                See Our Menu
              </a>
            </div>
          </div>

          {/* Hero cake display */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { emoji: "🎂", label: "Wedding Cakes", sub: "Custom designed" },
              { emoji: "🧁", label: "Cupcake Boxes", sub: "Perfect for gifting" },
              { emoji: "🍰", label: "Zanzibar Specials", sub: "Spiced & aromatic" },
              { emoji: "🌸", label: "Floral Designs", sub: "Edible art" },
            ].map(c => (
              <div key={c.label} style={{ background: "#fff", borderRadius: 16, padding: "24px 18px", textAlign: "center", border: `1px solid ${COLORS.roseLight}`, boxShadow: "0 2px 12px rgba(192,86,110,0.08)" }}>
                <div style={{ fontSize: 38, marginBottom: 10 }}>{c.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: 12, color: COLORS.muted, fontFamily: "system-ui" }}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WARDA */}
      <section style={{ background: "#fff", padding: "70px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "system-ui" }}>Why Choose Us</div>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.dark, margin: 0, fontFamily: "Georgia, serif" }}>Every cake tells a story</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {[
              { emoji: "🌿", title: "Fresh Daily", desc: "Baked every morning with locally sourced ingredients — no preservatives, ever." },
              { emoji: "✏️", title: "Fully Custom", desc: "Tell us your dream and we'll bake it. Any theme, flavour or design." },
              { emoji: "🚀", title: "Delivery in Zanzibar", desc: "We deliver across Mtopepo and surrounding areas on same-day orders." },
              { emoji: "💬", title: "WhatsApp Easy", desc: "Order, customise and track your cake directly over WhatsApp. Simple and fast." },
            ].map(f => (
              <div key={f.title} style={{ background: COLORS.cream, borderRadius: 14, padding: "28px 22px", textAlign: "center", border: `1px solid ${COLORS.roseLight}` }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.dark, marginBottom: 8, fontFamily: "Georgia, serif" }}>{f.title}</div>
                <div style={{ fontSize: 13, color: COLORS.muted, lineHeight: 1.6, fontFamily: "system-ui" }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ background: COLORS.cream, padding: "70px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "system-ui" }}>Our Menu</div>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.dark, margin: 0, fontFamily: "Georgia, serif" }}>What would you like to order?</h2>
          </div>

          {/* Category tabs */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 36, flexWrap: "wrap" }}>
            {MENU.map((m, i) => (
              <button key={i} onClick={() => setActiveCat(i)} style={{ background: activeCat === i ? COLORS.rose : "#fff", color: activeCat === i ? "#fff" : COLORS.rose, border: `2px solid ${COLORS.rose}`, padding: "9px 22px", borderRadius: 50, fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "system-ui", transition: "all 0.2s" }}>
                {m.cat}
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18 }}>
            {MENU[activeCat].items.map(item => (
              <div key={item.name} style={{ background: "#fff", borderRadius: 14, padding: "24px", border: `1px solid ${COLORS.roseLight}`, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.dark, fontFamily: "Georgia, serif" }}>{item.name}</div>
                    {item.tag && <span style={{ background: COLORS.roseLight, color: COLORS.rose, fontSize: 11, padding: "2px 10px", borderRadius: 20, fontWeight: 700, fontFamily: "system-ui" }}>{item.tag}</span>}
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 14, lineHeight: 1.5, fontFamily: "system-ui" }}>{item.desc}</div>
                  <a href={WA_LINK(`Hi! I'd like to order: ${item.name} (${item.price}) 🎂`)} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#25D366", color: "#fff", padding: "7px 16px", borderRadius: 50, fontSize: 12, fontWeight: 700, textDecoration: "none", fontFamily: "system-ui" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Order this
                  </a>
                </div>
                <div style={{ textAlign: "right", minWidth: 100 }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.rose, fontFamily: "system-ui" }}>{item.price}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 36 }}>
            <p style={{ fontSize: 14, color: COLORS.muted, marginBottom: 16, fontFamily: "system-ui" }}>Don't see what you're looking for? We do fully custom orders!</p>
            <WaButton msg="Hi Warda! I have a custom cake request 🎂" label="Chat with us for custom orders" />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section style={{ background: COLORS.rose, padding: "70px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ color: COLORS.goldLight, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "system-ui" }}>Our Creations</div>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: "#fff", margin: 0, fontFamily: "Georgia, serif" }}>Gallery</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {GALLERY.map((g, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 14, padding: "36px 16px", textAlign: "center", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer", transition: "transform 0.2s" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{g.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 4, fontFamily: "Georgia, serif" }}>{g.label}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", fontFamily: "system-ui", letterSpacing: 1 }}>{g.cat}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <WaButton msg="Hi! I want to see more of your cake photos 📸" label="See more on WhatsApp" style={{ background: "#fff", color: COLORS.rose }} />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#fff", padding: "70px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "system-ui" }}>Happy Customers</div>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.dark, margin: 0, fontFamily: "Georgia, serif" }}>What people are saying</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: COLORS.cream, borderRadius: 16, padding: "32px 24px", border: `1px solid ${COLORS.roseLight}` }}>
                <div style={{ marginBottom: 12 }}><Stars n={t.stars} /></div>
                <p style={{ fontSize: 15, color: COLORS.text, lineHeight: 1.7, marginBottom: 20, fontFamily: "Georgia, serif", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", background: COLORS.roseLight, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.rose, fontWeight: 800, fontSize: 16 }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted, fontFamily: "system-ui" }}>📍 {t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER CTA BANNER */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.goldLight} 0%, #fdf3e4 100%)`, padding: "70px 32px", textAlign: "center", borderTop: `3px solid ${COLORS.gold}` }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🎂</div>
        <h2 style={{ fontSize: 38, fontWeight: 700, color: COLORS.dark, marginBottom: 14, fontFamily: "Georgia, serif" }}>Ready to order your cake?</h2>
        <p style={{ fontSize: 16, color: COLORS.muted, marginBottom: 32, maxWidth: 480, margin: "0 auto 32px", fontFamily: "system-ui", lineHeight: 1.7 }}>
          Send us a WhatsApp message and we'll help you choose the perfect cake, customise every detail, and arrange delivery in Zanzibar.
        </p>
        <WaButton msg="Hi Warda! I'm ready to order a cake 🎂 Can you help me?" label="Chat with Warda on WhatsApp" style={{ fontSize: 17, padding: "16px 36px" }} />
      </section>

      {/* ABOUT */}
      <section style={{ background: COLORS.cream, padding: "70px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "system-ui" }}>Our Story</div>
            <h2 style={{ fontSize: 34, fontWeight: 700, color: COLORS.dark, marginBottom: 18, fontFamily: "Georgia, serif" }}>Born in Zanzibar, baked with heart</h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: COLORS.muted, marginBottom: 16, fontFamily: "system-ui" }}>
              Warda Cake & Bites started as a small kitchen dream in Mtopepo, Zanzibar — inspired by the island's rich spices, warm culture, and the joy of sharing sweet moments with family.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: COLORS.muted, marginBottom: 28, fontFamily: "system-ui" }}>
              Today we craft everything from simple birthday cakes to elaborate wedding masterpieces — each one hand-decorated and baked fresh to order. We believe every celebration deserves a cake as special as the moment itself.
            </p>
            <WaButton msg="Hi Warda! I'd love to know more about your bakery 🌸" label="Say hello on WhatsApp" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { val: "500+", label: "Cakes Delivered" },
              { val: "4.9★", label: "Average Rating" },
              { val: "3 yrs", label: "In Business" },
              { val: "100%", label: "Made Fresh" },
            ].map(s => (
              <div key={s.label} style={{ background: "#fff", borderRadius: 14, padding: "32px 20px", textAlign: "center", border: `1px solid ${COLORS.roseLight}`, boxShadow: "0 2px 10px rgba(192,86,110,0.07)" }}>
                <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.rose, marginBottom: 6, fontFamily: "Georgia, serif" }}>{s.val}</div>
                <div style={{ fontSize: 13, color: COLORS.muted, fontFamily: "system-ui" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / LOCATION */}
      <section style={{ background: "#fff", padding: "70px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <div>
            <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "system-ui" }}>Find Us</div>
            <h2 style={{ fontSize: 34, fontWeight: 700, color: COLORS.dark, marginBottom: 24, fontFamily: "Georgia, serif" }}>Visit or Contact Us</h2>
            {[
              ["📍", "Location", "Mtopepo, Zanzibar, Tanzania"],
              ["📱", "WhatsApp", "+255 000 000 000"],
              ["🕘", "Open Hours", "Every day, 8:00 AM – 8:00 PM"],
              ["🚚", "Delivery", "Available across Zanzibar island"],
            ].map(([icon, label, val]) => (
              <div key={label} style={{ display: "flex", gap: 16, marginBottom: 22, alignItems: "flex-start" }}>
                <div style={{ fontSize: 22, minWidth: 28 }}>{icon}</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.gold, marginBottom: 3, letterSpacing: 1, textTransform: "uppercase", fontFamily: "system-ui" }}>{label}</div>
                  <div style={{ fontSize: 15, color: COLORS.text, fontFamily: "system-ui" }}>{val}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8 }}>
              <WaButton msg="Hi Warda! I'd like to get directions to your bakery 📍" label="Get directions on WhatsApp" />
            </div>
          </div>

          {/* Map placeholder + WhatsApp quick messages */}
          <div>
            <div style={{ background: `linear-gradient(135deg, ${COLORS.roseLight}, ${COLORS.goldLight})`, borderRadius: 16, padding: "32px 24px", border: `1px solid ${COLORS.roseMid}`, marginBottom: 20, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🗺️</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.dark, marginBottom: 6, fontFamily: "Georgia, serif" }}>Mtopepo, Zanzibar</div>
              <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 18, fontFamily: "system-ui" }}>Tanzania · East Africa</div>
              <a href="https://maps.google.com/?q=Mtopepo+Zanzibar" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-block", background: COLORS.rose, color: "#fff", padding: "10px 22px", borderRadius: 50, fontSize: 13, fontWeight: 700, textDecoration: "none", fontFamily: "system-ui" }}>
                Open in Google Maps →
              </a>
            </div>
            <div style={{ background: COLORS.cream, borderRadius: 14, padding: "24px", border: `1px solid ${COLORS.roseLight}` }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark, marginBottom: 14, fontFamily: "Georgia, serif" }}>Quick WhatsApp Messages</div>
              {[
                ["🎂 Place an order", "Hi Warda! I'd like to place a cake order 🎂"],
                ["📸 See portfolio", "Hi! Can I see photos of your recent cakes? 📸"],
                ["💰 Get a quote", "Hi! Can you give me a price for a custom cake?"],
                ["🚚 Ask about delivery", "Hi Warda! Do you deliver to my area in Zanzibar?"],
              ].map(([label, msg]) => (
                <a key={label} href={WA_LINK(msg)} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 8, marginBottom: 8, background: "#fff", border: `1px solid ${COLORS.roseLight}`, textDecoration: "none", color: COLORS.text, fontSize: 14, fontFamily: "system-ui", transition: "background 0.15s" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: COLORS.dark, color: "rgba(255,255,255,0.55)", padding: "44px 32px 22px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40, marginBottom: 32 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 28 }}>🎂</span>
                <div>
                  <div style={{ color: COLORS.rose, fontWeight: 700, fontSize: 20, fontFamily: "Georgia, serif" }}>Warda</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontFamily: "system-ui" }}>Cake & Bites</div>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 18, fontFamily: "system-ui" }}>Handcrafted cakes and sweet bites, made fresh daily in Mtopepo, Zanzibar. Every order is baked with love.</p>
              <WaButton msg="Hi Warda! 🎂" label="Chat on WhatsApp" style={{ fontSize: 13, padding: "9px 18px" }} />
            </div>
            <div>
              <div style={{ color: COLORS.roseMid, fontWeight: 700, fontSize: 13, marginBottom: 14, fontFamily: "Georgia, serif" }}>Menu</div>
              {["Celebration Cakes", "Cupcakes & Bites", "Wedding Cakes", "Custom Orders", "Corporate Cakes"].map(l => (
                <div key={l} style={{ fontSize: 13, marginBottom: 8, cursor: "pointer", fontFamily: "system-ui" }}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{ color: COLORS.roseMid, fontWeight: 700, fontSize: 13, marginBottom: 14, fontFamily: "Georgia, serif" }}>Contact</div>
              <div style={{ fontSize: 13, marginBottom: 8, fontFamily: "system-ui" }}>📍 Mtopepo, Zanzibar</div>
              <div style={{ fontSize: 13, marginBottom: 8, fontFamily: "system-ui" }}>📱 WhatsApp only</div>
              <div style={{ fontSize: 13, marginBottom: 8, fontFamily: "system-ui" }}>🕘 8 AM – 8 PM daily</div>
              <div style={{ fontSize: 13, fontFamily: "system-ui" }}>🚚 Island-wide delivery</div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 18, display: "flex", justifyContent: "space-between", fontSize: 12, fontFamily: "system-ui" }}>
            <span>© 2025 Warda Cake & Bites · Mtopepo, Zanzibar</span>
            <span style={{ color: COLORS.muted }}>Made with 🎂 and love</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

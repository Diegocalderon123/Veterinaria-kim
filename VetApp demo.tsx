import { useState } from "react";

const COLORS = {
  green: "#1BA8A0",
  greenLight: "#E0F7F6",
  greenMid: "#4EC4BC",
  orange: "#F06FA0",
  orangeLight: "#FDE8F2",
  white: "#FAF8F5",
  gray: "#6B7280",
  grayLight: "#F3F4F6",
  dark: "#0D3333",
};

const PawLogo = () => (
  <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1BA8A0" />
        <stop offset="100%" stopColor="#F06FA0" />
      </linearGradient>
    </defs>
    <circle cx="21" cy="21" r="21" fill="url(#logoGrad)" />
    <ellipse cx="21" cy="25" rx="8" ry="6.5" fill="white" fillOpacity="0.95" />
    <ellipse cx="13.5" cy="17.5" rx="3" ry="3.8" fill="white" fillOpacity="0.9" />
    <ellipse cx="21" cy="15" rx="3" ry="3.8" fill="white" fillOpacity="0.9" />
    <ellipse cx="28.5" cy="17.5" rx="3" ry="3.8" fill="white" fillOpacity="0.9" />
    <path d="M19.5 24.2 Q21 22.5 22.5 24.2 Q24.5 22 25 24.5 Q25 27 21 29.5 Q17 27 17 24.5 Q17.5 22 19.5 24.2Z" fill="#F06FA0" fillOpacity="0.85" />
  </svg>
);

const HeroIllustration = () => (
  <svg width="190" height="175" viewBox="0 0 190 175" fill="none">
    <defs>
      <linearGradient id="bgCircle" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" stopColor="#E0F7F6" />
        <stop offset="100%" stopColor="#FDE8F2" />
      </linearGradient>
      <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="white" stopOpacity="0.6" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Soft glow background circle */}
    <circle cx="100" cy="95" r="72" fill="#E0F7F6" fillOpacity="0.55" />
    <circle cx="100" cy="95" r="55" fill="white" fillOpacity="0.3" />

    {/* ── DOG (left) ── */}
    {/* Dog body */}
    <ellipse cx="72" cy="130" rx="34" ry="28" fill="#E8C99A" />
    {/* Dog front legs */}
    <rect x="52" y="148" width="13" height="20" rx="7" fill="#D4AA7D" />
    <rect x="78" y="148" width="13" height="20" rx="7" fill="#D4AA7D" />
    {/* Dog paws */}
    <ellipse cx="58" cy="168" rx="8" ry="5" fill="#C9996A" />
    <ellipse cx="84" cy="168" rx="8" ry="5" fill="#C9996A" />
    {/* Dog tail */}
    <path d="M104 125 Q122 105 116 88" stroke="#D4AA7D" strokeWidth="9" strokeLinecap="round" fill="none" />
    <circle cx="116" cy="88" r="5" fill="#E8C99A" />
    {/* Dog head */}
    <circle cx="72" cy="96" r="28" fill="#E8C99A" />
    {/* Dog snout */}
    <ellipse cx="72" cy="108" rx="14" ry="10" fill="#D4AA7D" />
    {/* Dog ears — floppy */}
    <ellipse cx="49" cy="82" rx="11" ry="17" fill="#C9996A" transform="rotate(-20 49 82)" />
    <ellipse cx="95" cy="82" rx="11" ry="17" fill="#C9996A" transform="rotate(20 95 82)" />
    {/* Dog inner ears */}
    <ellipse cx="49" cy="83" rx="6" ry="11" fill="#F4B8A0" fillOpacity="0.6" transform="rotate(-20 49 83)" />
    <ellipse cx="95" cy="83" rx="6" ry="11" fill="#F4B8A0" fillOpacity="0.6" transform="rotate(20 95 83)" />
    {/* Dog eyes */}
    <circle cx="63" cy="92" r="6" fill="#2D1B0E" />
    <circle cx="81" cy="92" r="6" fill="#2D1B0E" />
    {/* Eye shine */}
    <circle cx="65" cy="90" r="2" fill="white" />
    <circle cx="83" cy="90" r="2" fill="white" />
    <circle cx="66.5" cy="91.5" r="1" fill="white" fillOpacity="0.6" />
    <circle cx="84.5" cy="91.5" r="1" fill="white" fillOpacity="0.6" />
    {/* Dog nose */}
    <ellipse cx="72" cy="105" rx="5.5" ry="4" fill="#1A0A00" />
    <ellipse cx="71" cy="104" rx="2" ry="1.5" fill="white" fillOpacity="0.4" />
    {/* Dog smile */}
    <path d="M65 111 Q72 118 79 111" stroke="#1A0A00" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {/* Tongue */}
    <ellipse cx="72" cy="117" rx="4" ry="5" fill="#F06FA0" />
    <path d="M68 117 Q72 115 76 117" stroke="#D45585" strokeWidth="0.8" fill="none" />
    {/* Dog blush */}
    <ellipse cx="57" cy="100" rx="7" ry="4" fill="#F06FA0" fillOpacity="0.25" />
    <ellipse cx="87" cy="100" rx="7" ry="4" fill="#F06FA0" fillOpacity="0.25" />

    {/* ── CAT (right, sitting on a small platform) ── */}
    {/* Platform / cushion */}
    <ellipse cx="140" cy="163" rx="28" ry="9" fill="#B2E8E5" fillOpacity="0.7" />
    {/* Cat body */}
    <ellipse cx="140" cy="138" rx="22" ry="26" fill="#F5E6D3" />
    {/* Cat tail */}
    <path d="M162 148 Q178 138 170 120 Q165 108 155 115" stroke="#E0C9A8" strokeWidth="8" strokeLinecap="round" fill="none" />
    {/* Cat front paws on lap */}
    <ellipse cx="130" cy="158" rx="10" ry="6" fill="#EDD9BE" />
    <ellipse cx="150" cy="158" rx="10" ry="6" fill="#EDD9BE" />
    {/* Paw toes */}
    <circle cx="126" cy="160" r="2.5" fill="#D9C0A3" />
    <circle cx="130" cy="162" r="2.5" fill="#D9C0A3" />
    <circle cx="134" cy="160" r="2.5" fill="#D9C0A3" />
    <circle cx="146" cy="160" r="2.5" fill="#D9C0A3" />
    <circle cx="150" cy="162" r="2.5" fill="#D9C0A3" />
    <circle cx="154" cy="160" r="2.5" fill="#D9C0A3" />
    {/* Cat head */}
    <circle cx="140" cy="108" r="24" fill="#F5E6D3" />
    {/* Cat ears */}
    <polygon points="121,92 114,70 132,86" fill="#F5E6D3" />
    <polygon points="159,92 166,70 148,86" fill="#F5E6D3" />
    {/* Inner ears */}
    <polygon points="122,90 117,75 130,86" fill="#F4B8C8" fillOpacity="0.7" />
    <polygon points="158,90 163,75 150,86" fill="#F4B8C8" fillOpacity="0.7" />
    {/* Cat eyes — big and expressive */}
    <ellipse cx="131" cy="106" rx="7.5" ry="8" fill="#2D4A1E" />
    <ellipse cx="149" cy="106" rx="7.5" ry="8" fill="#2D4A1E" />
    {/* Iris */}
    <ellipse cx="131" cy="106" rx="4" ry="7" fill="#1BA8A0" fillOpacity="0.6" />
    <ellipse cx="149" cy="106" rx="4" ry="7" fill="#1BA8A0" fillOpacity="0.6" />
    {/* Pupil */}
    <ellipse cx="131" cy="107" rx="2" ry="6" fill="#0D0D0D" />
    <ellipse cx="149" cy="107" rx="2" ry="6" fill="#0D0D0D" />
    {/* Eye shine */}
    <circle cx="133" cy="103" r="2.2" fill="white" />
    <circle cx="151" cy="103" r="2.2" fill="white" />
    <circle cx="134.5" cy="105" r="1" fill="white" fillOpacity="0.7" />
    <circle cx="152.5" cy="105" r="1" fill="white" fillOpacity="0.7" />
    {/* Cat nose */}
    <path d="M137 115 L140 118 L143 115 Q140 112 137 115Z" fill="#F06FA0" />
    {/* Cat mouth */}
    <path d="M140 118 Q136 122 133 120" stroke="#C47A90" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M140 118 Q144 122 147 120" stroke="#C47A90" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    {/* Whiskers */}
    <line x1="108" y1="114" x2="128" y2="116" stroke="#B0A090" strokeWidth="1" strokeLinecap="round" />
    <line x1="108" y1="118" x2="128" y2="118" stroke="#B0A090" strokeWidth="1" strokeLinecap="round" />
    <line x1="108" y1="122" x2="128" y2="120" stroke="#B0A090" strokeWidth="1" strokeLinecap="round" />
    <line x1="152" y1="116" x2="172" y2="114" stroke="#B0A090" strokeWidth="1" strokeLinecap="round" />
    <line x1="152" y1="118" x2="172" y2="118" stroke="#B0A090" strokeWidth="1" strokeLinecap="round" />
    <line x1="152" y1="120" x2="172" y2="122" stroke="#B0A090" strokeWidth="1" strokeLinecap="round" />
    {/* Cat blush */}
    <ellipse cx="122" cy="113" rx="7" ry="4" fill="#F06FA0" fillOpacity="0.2" />
    <ellipse cx="158" cy="113" rx="7" ry="4" fill="#F06FA0" fillOpacity="0.2" />
    {/* Cat stripes on forehead */}
    <path d="M136 92 Q140 88 144 92" stroke="#D9C0A3" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M133 88 Q140 83 147 88" stroke="#D9C0A3" strokeWidth="1.5" fill="none" strokeLinecap="round" />

    {/* ── Stethoscope on cat ── */}
    <path d="M128 130 Q118 148 120 160" stroke="#1BA8A0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <circle cx="120" cy="161" r="5" fill="#1BA8A0" />
    <circle cx="120" cy="161" r="2.5" fill="white" />

    {/* ── Floating hearts ── */}
    <path d="M30 55 Q32 53 34 55 Q36 52 37 55 Q37 58 32 62 Q27 58 27 55 Q28 52 30 55Z" fill="#F06FA0" fillOpacity="0.7" />
    <path d="M155 50 Q156.5 48.5 158 50 Q159.5 48 160.5 50 Q160.5 52.5 156.5 55.5 Q152.5 52.5 152.5 50 Q153.5 48 155 50Z" fill="#1BA8A0" fillOpacity="0.6" />
    <path d="M22 88 Q23 87 24 88 Q25 86.5 26 88 Q26 90 23 92 Q20 90 20 88 Q21 86.5 22 88Z" fill="#F06FA0" fillOpacity="0.4" />
    <path d="M170 78 Q171.5 76.5 173 78 Q175 76 176 78 Q176 81 172 84 Q168 81 168 78 Q169 76 170 78Z" fill="#1BA8A0" fillOpacity="0.45" />

    {/* ── Stars / sparkles ── */}
    <path d="M42 40 L43.5 44 L47 44 L44.3 46.5 L45.5 50 L42 47.8 L38.5 50 L39.7 46.5 L37 44 L40.5 44Z" fill="#F06FA0" fillOpacity="0.5" />
    <path d="M165 38 L166 40.5 L168.5 40.5 L166.5 42 L167.3 44.5 L165 43 L162.7 44.5 L163.5 42 L161.5 40.5 L164 40.5Z" fill="#1BA8A0" fillOpacity="0.55" />
  </svg>
);

const services = [
  {
    id: "agendar",
    icon: "📅",
    title: "Agendar Visita",
    desc: "Programa una cita para tu mascota",
    color: COLORS.green,
    bg: COLORS.greenLight,
  },
  {
    id: "asesorias",
    icon: "💬",
    title: "Asesorías",
    desc: "Consulta con nuestros expertos",
    color: "#7C5CBF",
    bg: "#F0EAFF",
  },
  {
    id: "atencion",
    icon: "🩺",
    title: "Atención Médica",
    desc: "Revisión y tratamientos",
    color: "#2196A8",
    bg: "#E3F7F9",
  },
  {
    id: "urgencias",
    icon: "🚨",
    title: "Urgencias",
    desc: "Atención inmediata 24/7",
    color: "#D9372A",
    bg: "#FDECEB",
  },
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"
];
const petTypes = ["🐶 Perro", "🐱 Gato", "🐰 Conejo", "🐦 Ave", "🦎 Reptil", "Otro"];
const NOTIFY_EMAIL = "kimaranedalenz@gmail.com";


const PETSHOP_PETS = ["Todos", "🐶 Perro", "🐱 Gato", "🐰 Conejo", "🐦 Ave"];
const PRICE_RANGES = [
  { label: "Todos", min: 0, max: Infinity },
  { label: "Hasta $15K", min: 0, max: 15000 },
  { label: "$15K–$40K", min: 15000, max: 40000 },
  { label: "$40K+", min: 40000, max: Infinity },
];
const PRODUCTS = [
  { id: 1, name: "Snacks dentales", pet: "🐶 Perro", price: 12000, icon: "🦴", desc: "Pack x20 unidades", badge: "⭐ Popular" },
  { id: 2, name: "Arena sanitaria", pet: "🐱 Gato", price: 18000, icon: "🪨", desc: "5 kg premium", badge: "" },
  { id: 3, name: "Shampoo antipulgas", pet: "🐶 Perro", price: 22000, icon: "🛁", desc: "300ml orgánico", badge: "🏷️ Oferta" },
  { id: 4, name: "Rascador con casa", pet: "🐱 Gato", price: 55000, icon: "🏠", desc: "3 niveles sisal", badge: "" },
  { id: 5, name: "Pellet premium", pet: "🐰 Conejo", price: 14000, icon: "🌿", desc: "1 kg fibra alta", badge: "" },
  { id: 6, name: "Comedero automático", pet: "🐶 Perro", price: 48000, icon: "🍽️", desc: "Programable 4L", badge: "⭐ Popular" },
  { id: 7, name: "Juguete plumas", pet: "🐱 Gato", price: 9000, icon: "🪶", desc: "Set x3 varitas", badge: "" },
  { id: 8, name: "Jaula espaciosa", pet: "🐦 Ave", price: 62000, icon: "🐦", desc: "60x40cm inox", badge: "" },
  { id: 9, name: "Collar GPS", pet: "🐶 Perro", price: 79000, icon: "📡", desc: "Rastreo en tiempo real", badge: "🆕 Nuevo" },
  { id: 10, name: "Cama ortopédica", pet: "🐶 Perro", price: 38000, icon: "🛏️", desc: "Memoria foam M", badge: "" },
  { id: 11, name: "Ropa impermeable", pet: "🐶 Perro", price: 25000, icon: "🧥", desc: "Talla S/M/L", badge: "" },
  { id: 12, name: "Alpiste premium", pet: "🐦 Ave", price: 8000, icon: "🌾", desc: "500g mezcla 5 semillas", badge: "" },
];
const SHIPPING = [
  { icon: "🚀", label: "Express (mismo día)", price: 5990, desc: "Antes de las 3 PM" },
  { icon: "📦", label: "Estándar (2–3 días)", price: 2990, desc: "Lun–Sáb" },
  { icon: "🎁", label: "Gratis (sobre $50K)", price: 0, desc: "Compras mayores a $50.000" },
];

function PetShopSection({ setScreen, setActiveService }) {
  const [petFilter, setPetFilter] = useState("Todos");
  const [priceFilter, setPriceFilter] = useState(0);
  const [cart, setCart] = useState([]);
  const [shipping, setShipping] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const range = PRICE_RANGES[priceFilter];
  const filtered = PRODUCTS.filter(p =>
    (petFilter === "Todos" || p.pet === petFilter) &&
    p.price >= range.min && p.price < range.max
  );

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      return ex ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...product, qty: 1 }];
    });
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const shippingCost = shipping !== null ? (cartTotal >= 50000 && SHIPPING[shipping].price === 0 ? 0 : SHIPPING[shipping]?.price || 0) : null;

  const fmt = (n) => "$" + n.toLocaleString("es-CL");

  if (showCart) return (
    <div style={{ padding: "0 20px 20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 18px" }}>
        <button onClick={() => setShowCart(false)} style={{ background: "#F3F4F6", border: "none", borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 16 }}>←</button>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: COLORS.dark }}>🛒 Mi Carrito ({cartCount})</h2>
      </div>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>🛒</div>
          <p style={{ color: COLORS.gray, fontSize: 14 }}>Tu carrito está vacío</p>
          <button onClick={() => setShowCart(false)} style={{ ...cartBtnStyle, marginTop: 8 }}>Ver productos</button>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", background: "white", borderRadius: 16, padding: "14px 14px", marginBottom: 10, boxShadow: "0 2px 10px rgba(0,0,0,0.06)", gap: 12 }}>
              <div style={{ width: 48, height: 48, background: COLORS.greenLight, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.dark }}>{item.name}</div>
                <div style={{ fontSize: 12, color: COLORS.gray }}>{item.pet} · {item.desc}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.green, marginTop: 2 }}>{fmt(item.price)} × {item.qty}</div>
              </div>
              <button onClick={() => removeFromCart(item.id)} style={{ background: "#FDE8F2", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: COLORS.orange, fontSize: 14, fontWeight: 700 }}>✕</button>
            </div>
          ))}

          {/* Shipping selector */}
          <div style={{ background: "white", borderRadius: 18, padding: "16px", marginTop: 16, marginBottom: 16, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 800, color: COLORS.dark }}>🚚 Método de envío</p>
            {SHIPPING.map((s, i) => (
              <button key={i} onClick={() => setShipping(i)}
                style={{ display: "flex", alignItems: "center", width: "100%", textAlign: "left", padding: "12px 14px", borderRadius: 14, border: `2px solid ${shipping === i ? COLORS.green : "#E5E7EB"}`, background: shipping === i ? COLORS.greenLight : "white", cursor: "pointer", marginBottom: i < 2 ? 8 : 0, transition: "all 0.2s", gap: 10 }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: shipping === i ? COLORS.green : COLORS.dark }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray }}>{s.desc}</div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 800, color: s.price === 0 ? COLORS.green : COLORS.dark }}>
                  {s.price === 0 && cartTotal >= 50000 ? "¡Gratis!" : s.price === 0 ? `+${fmt(s.price)} (requiere $50K)` : "+" + fmt(s.price)}
                </span>
              </button>
            ))}
          </div>

          {/* Order summary */}
          <div style={{ background: "linear-gradient(135deg,#E0F7F6,#FDE8F2)", borderRadius: 18, padding: "16px 18px", marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: COLORS.gray }}>Subtotal ({cartCount} productos)</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.dark }}>{fmt(cartTotal)}</span>
            </div>
            {shipping !== null && (
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: COLORS.gray }}>Envío ({SHIPPING[shipping].label.split(" ")[0]})</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: shippingCost === 0 ? COLORS.green : COLORS.dark }}>
                  {shippingCost === 0 ? "¡Gratis!" : fmt(shippingCost)}
                </span>
              </div>
            )}
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: 10, marginTop: 4, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: COLORS.dark }}>Total</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: COLORS.green }}>
                {shipping !== null ? fmt(cartTotal + shippingCost) : fmt(cartTotal)}
              </span>
            </div>
            {cartTotal < 50000 && (
              <p style={{ margin: "8px 0 0", fontSize: 11, color: COLORS.green, fontWeight: 600 }}>
                💡 Agrega {fmt(50000 - cartTotal)} más para envío gratis
              </p>
            )}
          </div>

          <button
            onClick={() => alert("¡Redirigiendo a PayPal para completar tu compra!")}
            disabled={shipping === null}
            style={{ display: "block", width: "100%", padding: "15px", background: shipping !== null ? "#009CDE" : "#B0D4EC", color: "white", border: "none", borderRadius: 14, fontSize: 15, fontWeight: 800, cursor: shipping !== null ? "pointer" : "default", boxShadow: shipping !== null ? "0 4px 16px rgba(0,156,222,0.4)" : "none" }}>
            💳 Pagar con PayPal
          </button>
        </>
      )}
    </div>
  );

  return (
    <div style={{ padding: "0 20px 12px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "24px 0 14px" }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, color: COLORS.dark, margin: 0 }}>🛍️ Pet Shop</h2>
        <button onClick={() => setShowCart(true)} style={{ position: "relative", background: COLORS.orangeLight, border: "none", borderRadius: 12, padding: "8px 14px", cursor: "pointer", fontSize: 18 }}>
          🛒
          {cartCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, background: COLORS.orange, color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>}
        </button>
      </div>

      {/* Pet filter */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 12, scrollbarWidth: "none" }}>
        {PETSHOP_PETS.map(p => (
          <button key={p} onClick={() => setPetFilter(p)}
            style={{ flexShrink: 0, padding: "7px 14px", borderRadius: 20, border: `2px solid ${petFilter === p ? COLORS.green : "#E5E7EB"}`, background: petFilter === p ? COLORS.green : "white", color: petFilter === p ? "white" : COLORS.gray, fontWeight: 700, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s" }}>
            {p}
          </button>
        ))}
      </div>

      {/* Price filter */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", scrollbarWidth: "none" }}>
        {PRICE_RANGES.map((r, i) => (
          <button key={r.label} onClick={() => setPriceFilter(i)}
            style={{ flexShrink: 0, padding: "6px 12px", borderRadius: 10, border: `2px solid ${priceFilter === i ? COLORS.orange : "#E5E7EB"}`, background: priceFilter === i ? COLORS.orangeLight : "white", color: priceFilter === i ? COLORS.orange : COLORS.gray, fontWeight: 600, fontSize: 11, cursor: "pointer", whiteSpace: "nowrap" }}>
            {r.label}
          </button>
        ))}
      </div>

      {/* Shipping info strip */}
      <div style={{ background: "linear-gradient(90deg,#E0F7F6,#FDE8F2)", borderRadius: 12, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 16 }}>🚚</span>
        <span style={{ fontSize: 12, color: COLORS.dark, fontWeight: 600 }}>Envío express desde <b style={{ color: COLORS.green }}>$2.990</b> · <b style={{ color: COLORS.green }}>¡Gratis sobre $50.000!</b></span>
      </div>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "32px 0", color: COLORS.gray }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
          <p style={{ fontSize: 13 }}>Sin productos en esta categoría</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {filtered.map(product => (
            <div key={product.id} style={{ background: "white", borderRadius: 18, padding: "14px 12px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", position: "relative", display: "flex", flexDirection: "column" }}>
              {product.badge && (
                <span style={{ position: "absolute", top: 10, right: 10, background: product.badge.includes("Oferta") ? COLORS.orangeLight : product.badge.includes("Nuevo") ? "#EEF2FF" : COLORS.greenLight, color: product.badge.includes("Oferta") ? COLORS.orange : product.badge.includes("Nuevo") ? "#6366F1" : COLORS.green, fontSize: 9, fontWeight: 800, borderRadius: 6, padding: "2px 7px" }}>
                  {product.badge}
                </span>
              )}
              <div style={{ width: 52, height: 52, background: COLORS.greenLight, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 10 }}>
                {product.icon}
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.dark, marginBottom: 2, lineHeight: 1.3 }}>{product.name}</div>
              <div style={{ fontSize: 10, color: COLORS.gray, marginBottom: 6 }}>{product.desc}</div>
              <div style={{ fontSize: 11, color: COLORS.green, fontWeight: 600, marginBottom: 8 }}>{product.pet}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: COLORS.dark }}>{fmt(product.price)}</span>
                <button onClick={() => addToCart(product)}
                  style={{ background: `linear-gradient(135deg,${COLORS.green},${COLORS.greenMid})`, border: "none", borderRadius: 10, padding: "7px 12px", color: "white", fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: "0 2px 8px rgba(27,168,160,0.35)" }}>
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const cartBtnStyle = { display: "block", width: "100%", padding: "12px", background: COLORS.green, color: "white", border: "none", borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: "pointer" };

function HomeScreen({ setScreen, setActiveService }) {
  return (
    <div style={{ padding: "0 0 80px" }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.green} 0%, ${COLORS.greenMid} 100%)`,
        padding: "32px 24px 0",
        borderRadius: "0 0 36px 36px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, margin: 0 }}>Bienvenido a</p>
          <h1 style={{ color: "white", fontSize: 28, fontWeight: 800, margin: "4px 0 4px", lineHeight: 1.1 }}>
            Veterinaria Kim
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, margin: "0 0 20px", maxWidth: 180 }}>
            El cuidado que tu mascota merece, cuando lo necesitas
          </p>
          <button
            onClick={() => { setActiveService("agendar"); setScreen("service"); }}
            style={{
              background: COLORS.orange,
              color: "white",
              border: "none",
              borderRadius: 14,
              padding: "12px 22px",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              marginBottom: 24,
              boxShadow: "0 4px 16px rgba(244,132,95,0.45)",
            }}
          >
            Agendar ahora →
          </button>
        </div>
        <div style={{ position: "absolute", right: -18, bottom: 0, zIndex: 0 }}>
          <HeroIllustration />
        </div>
      </div>

      {/* Quick stats */}
      <div style={{ display: "flex", gap: 12, padding: "20px 20px 0", justifyContent: "center" }}>
        {[["500+", "Mascotas"], ["15", "Vets"], ["24/7", "Urgencias"]].map(([n, l]) => (
          <div key={l} style={{
            flex: 1, background: "white", borderRadius: 16, padding: "14px 8px",
            textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.07)"
          }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.green }}>{n}</div>
            <div style={{ fontSize: 11, color: COLORS.gray }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Services */}
      <div style={{ padding: "24px 20px 0" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: COLORS.dark, margin: "0 0 16px" }}>
          Nuestros Servicios
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => { setActiveService(s.id); setScreen("service"); }}
              style={{
                background: s.bg,
                border: `2px solid transparent`,
                borderRadius: 20,
                padding: "20px 16px",
                textAlign: "left",
                cursor: "pointer",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontSize: 11, color: COLORS.gray, lineHeight: 1.4 }}>{s.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div style={{ padding: "24px 20px 0" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: COLORS.dark, margin: "0 0 14px" }}>
          Consejos del día 🐾
        </h2>
        <div style={{ background: "white", borderRadius: 20, padding: 18, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          {[
            { icon: "💧", tip: "Asegúrate que tu mascota tenga agua fresca siempre disponible." },
            { icon: "🎾", tip: "30 min de ejercicio diario mejora la salud de tu perro." },
            { icon: "🦷", tip: "Cepilla los dientes de tu mascota 2-3 veces por semana." },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: i < 2 ? 14 : 0 }}>
              <span style={{ fontSize: 22 }}>{t.icon}</span>
              <p style={{ margin: 0, fontSize: 13, color: COLORS.gray, lineHeight: 1.5 }}>{t.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pet Shop */}
      <PetShopSection setScreen={setScreen} setActiveService={setActiveService} />
    </div>
  );
}

function AgendarScreen({ onBack }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ petName: "", petType: "", ownerName: "", ownerEmail: "", date: "", time: "", vet: "", reason: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const stepLabels = ["Mascota", "Fecha y Hora", "Veterinario", "Resumen", "Pago"];

  const handleConfirm = () => {
    setSending(true);
    setTimeout(() => { setSending(false); setDone(true); }, 2000);
  };

  const reset = () => { setDone(false); setStep(1); setForm({ petName: "", petType: "", ownerName: "", ownerEmail: "", date: "", time: "", vet: "", reason: "" }); onBack(); };

  if (done) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", padding: "32px 24px", textAlign: "center" }}>
      {/* Success animation ring */}
      <div style={{ width: 100, height: 100, borderRadius: "50%", background: "linear-gradient(135deg, #1BA8A0, #F06FA0)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: "0 8px 32px rgba(27,168,160,0.35)" }}>
        <span style={{ fontSize: 48 }}>✅</span>
      </div>
      <h2 style={{ color: COLORS.dark, fontSize: 24, margin: "0 0 6px", fontWeight: 800 }}>¡Cita Confirmada!</h2>
      <p style={{ color: COLORS.gray, fontSize: 14, margin: "0 0 20px" }}>Tu visita ha sido agendada con éxito</p>

      {/* Summary card */}
      <div style={{ background: "white", borderRadius: 20, padding: "20px 24px", width: "100%", maxWidth: 340, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", textAlign: "left", marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid #F0F0F0" }}>
          <span style={{ fontWeight: 800, fontSize: 15, color: COLORS.dark }}>Resumen de cita</span>
          <span style={{ background: COLORS.greenLight, color: COLORS.green, fontSize: 11, fontWeight: 700, borderRadius: 8, padding: "3px 10px" }}>Confirmada</span>
        </div>
        {[
          ["🐾", "Mascota", `${form.petName} · ${form.petType}`],
          ["👤", "Dueño", form.ownerName],
          ["📅", "Fecha", form.date],
          ["🕐", "Hora", form.time],
          ["🩺", "Veterinario", form.vet],
        ].map(([ico, label, val]) => (
          <div key={label} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 16, width: 20 }}>{ico}</span>
            <div>
              <div style={{ fontSize: 10, color: COLORS.gray, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
              <div style={{ fontSize: 13, color: COLORS.dark, fontWeight: 600 }}>{val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Email notification banner */}
      <div style={{ background: "linear-gradient(135deg, #E0F7F6, #FDE8F2)", borderRadius: 16, padding: "14px 18px", width: "100%", maxWidth: 340, marginBottom: 24, textAlign: "left" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 22 }}>📧</span>
          <div>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: COLORS.dark }}>Notificación enviada</p>
            <p style={{ margin: "3px 0 0", fontSize: 12, color: COLORS.gray, lineHeight: 1.4 }}>
              Se envió una confirmación a<br />
              <span style={{ color: COLORS.green, fontWeight: 700 }}>{NOTIFY_EMAIL}</span>
            </p>
          </div>
        </div>
      </div>

      <button onClick={reset}
        style={{ background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenMid})`, color: "white", border: "none", borderRadius: 14, padding: "14px 36px", fontWeight: 700, cursor: "pointer", fontSize: 15, boxShadow: "0 4px 16px rgba(27,168,160,0.35)" }}>
        Volver al inicio
      </button>
    </div>
  );

  return (
    <div style={{ padding: "0 20px 100px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: COLORS.dark, margin: "24px 0 16px" }}>📅 Agendar Visita</h2>

      {/* Step indicator */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 28, gap: 4 }}>
        {stepLabels.map((label, i) => {
          const s = i + 1;
          const active = step === s;
          const done2 = step > s;
          return (
            <div key={s} style={{ display: "flex", alignItems: "center", flex: s < 4 ? 1 : "none" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: done2 ? COLORS.green : active ? `linear-gradient(135deg,${COLORS.green},${COLORS.orange})` : "#E5E7EB",
                  color: active || done2 ? "white" : COLORS.gray,
                  fontSize: 12, fontWeight: 800,
                  boxShadow: active ? "0 2px 10px rgba(27,168,160,0.4)" : "none",
                  transition: "all 0.3s"
                }}>
                  {done2 ? "✓" : s}
                </div>
                <span style={{ fontSize: 9, color: active ? COLORS.green : COLORS.gray, fontWeight: active ? 700 : 500, whiteSpace: "nowrap" }}>{label}</span>
              </div>
              {s < 4 && <div style={{ flex: 1, height: 2, borderRadius: 99, background: step > s ? COLORS.green : "#E5E7EB", margin: "0 4px 16px", transition: "background 0.3s" }} />}
            </div>
          );
        })}
      </div>

      {/* STEP 1: Mascota */}
      {step === 1 && (
        <div>
          <label style={labelStyle}>Nombre del dueño</label>
          <input style={inputStyle} placeholder="Ej: María López" value={form.ownerName} onChange={e => setForm({ ...form, ownerName: e.target.value })} />
          <label style={labelStyle}>Nombre de tu mascota</label>
          <input style={inputStyle} placeholder="Ej: Luna" value={form.petName} onChange={e => setForm({ ...form, petName: e.target.value })} />
          <label style={labelStyle}>Tipo de mascota</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
            {petTypes.map(p => (
              <button key={p} onClick={() => setForm({ ...form, petType: p })}
                style={{ padding: "9px 14px", borderRadius: 12, border: `2px solid ${form.petType === p ? COLORS.green : "#E5E7EB"}`, background: form.petType === p ? COLORS.greenLight : "white", color: form.petType === p ? COLORS.green : COLORS.gray, fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}>
                {p}
              </button>
            ))}
          </div>
          <label style={labelStyle}>Motivo de la visita (opcional)</label>
          <input style={{ ...inputStyle, marginBottom: 20 }} placeholder="Ej: Revisión anual, vacunas..." value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} />
          <button onClick={() => { if (form.ownerName && form.petName && form.petType) setStep(2); }}
            style={{ ...btnStyle, background: form.ownerName && form.petName && form.petType ? `linear-gradient(135deg,${COLORS.green},${COLORS.greenMid})` : "#D1D5DB", cursor: form.ownerName && form.petName && form.petType ? "pointer" : "default", boxShadow: form.ownerName && form.petName && form.petType ? "0 4px 14px rgba(27,168,160,0.35)" : "none" }}>
            Continuar →
          </button>
        </div>
      )}

      {/* STEP 2: Fecha y hora */}
      {step === 2 && (
        <div>
          <label style={labelStyle}>Fecha de la cita</label>
          <input type="date" min={today} style={inputStyle} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          <label style={labelStyle}>Hora disponible <span style={{ color: COLORS.gray, fontWeight: 400 }}>(9:00 AM – 6:00 PM)</span></label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
            {timeSlots.map(t => (
              <button key={t} onClick={() => setForm({ ...form, time: t })}
                style={{ padding: "11px 8px", borderRadius: 12, border: `2px solid ${form.time === t ? COLORS.green : "#E5E7EB"}`, background: form.time === t ? COLORS.greenLight : "white", color: form.time === t ? COLORS.green : COLORS.dark, fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s", boxShadow: form.time === t ? "0 2px 8px rgba(27,168,160,0.2)" : "none" }}>
                {t}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setStep(1)} style={{ ...btnStyle, background: "#F3F4F6", color: COLORS.dark, flex: "0 0 80px" }}>← Atrás</button>
            <button onClick={() => { if (form.date && form.time) setStep(3); }}
              style={{ ...btnStyle, flex: 1, background: form.date && form.time ? `linear-gradient(135deg,${COLORS.green},${COLORS.greenMid})` : "#D1D5DB", boxShadow: form.date && form.time ? "0 4px 14px rgba(27,168,160,0.35)" : "none" }}>
              Continuar →
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Veterinario */}
      {step === 3 && (
        <div>
          <label style={labelStyle}>Elige tu veterinario</label>
          {[
            { name: "Dra. Kimberly Araneda", spec: "Especialista canina 🐶", avail: "Disponible" },
            { name: "Dra. Catalina Poblete", spec: "Especialista felina 🐱", avail: "Disponible" },
            { name: "Sin preferencia", spec: "El disponible en tu horario", avail: "Flexible" },
          ].map(v => (
            <button key={v.name} onClick={() => setForm({ ...form, vet: v.name })}
              style={{ display: "flex", alignItems: "center", width: "100%", textAlign: "left", marginBottom: 10, padding: "14px 16px", borderRadius: 16, border: `2px solid ${form.vet === v.name ? COLORS.green : "#E5E7EB"}`, background: form.vet === v.name ? COLORS.greenLight : "white", cursor: "pointer", transition: "all 0.2s", boxShadow: form.vet === v.name ? "0 2px 10px rgba(27,168,160,0.2)" : "none" }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: form.vet === v.name ? COLORS.green : "#E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginRight: 12, flexShrink: 0 }}>
                {v.name === "Sin preferencia" ? "🔀" : "🩺"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: form.vet === v.name ? COLORS.green : COLORS.dark }}>{v.name}</div>
                <div style={{ fontSize: 11, color: COLORS.gray }}>{v.spec}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: v.avail === "Disponible" ? COLORS.green : v.avail === "Limitado" ? COLORS.orange : COLORS.gray, background: v.avail === "Disponible" ? COLORS.greenLight : v.avail === "Limitado" ? COLORS.orangeLight : "#F3F4F6", borderRadius: 8, padding: "3px 8px" }}>{v.avail}</span>
            </button>
          ))}

          {/* Resumen previo */}
          {form.vet && (
            <div style={{ background: "linear-gradient(135deg,#E0F7F6,#FDE8F2)", borderRadius: 16, padding: 16, margin: "14px 0 18px" }}>
              <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 800, color: COLORS.dark }}>📋 Resumen de tu cita</p>
              <p style={{ margin: 0, fontSize: 12, color: COLORS.gray, lineHeight: 1.7 }}>
                🐾 <b>{form.petName}</b> · {form.petType}<br />
                👤 {form.ownerName}<br />
                📅 {form.date} · {form.time}<br />
                🩺 {form.vet}
                {form.reason && <><br />📝 {form.reason}</>}
              </p>
            </div>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setStep(2)} style={{ ...btnStyle, background: "#F3F4F6", color: COLORS.dark, flex: "0 0 80px" }}>← Atrás</button>
            <button onClick={() => { if (form.vet) setStep(4); }}
              style={{ ...btnStyle, flex: 1, background: form.vet ? `linear-gradient(135deg,${COLORS.green},${COLORS.greenMid})` : "#D1D5DB", boxShadow: form.vet ? "0 4px 14px rgba(27,168,160,0.35)" : "none" }}>
              Continuar →
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Correo y confirmación */}
      {step === 4 && (
        <div>
          <div style={{ background: "white", borderRadius: 20, padding: "18px 18px", marginBottom: 18, boxShadow: "0 2px 14px rgba(0,0,0,0.07)" }}>
            <p style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 800, color: COLORS.dark }}>📋 Confirma tu cita</p>
            {[
              ["🐾", "Mascota", `${form.petName} · ${form.petType}`],
              ["👤", "Dueño", form.ownerName],
              ["📅", "Fecha", form.date],
              ["🕐", "Hora", form.time],
              ["🩺", "Veterinario", form.vet],
            ].map(([ico, label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #F3F4F6" }}>
                <span style={{ fontSize: 12, color: COLORS.gray }}>{ico} {label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.dark, maxWidth: 180, textAlign: "right" }}>{val}</span>
              </div>
            ))}
            {form.reason && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0" }}>
                <span style={{ fontSize: 12, color: COLORS.gray }}>📝 Motivo</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.dark }}>{form.reason}</span>
              </div>
            )}
          </div>

          {/* Email notification field */}
          <div style={{ background: "linear-gradient(135deg,#E0F7F6,#FDE8F2)", borderRadius: 16, padding: "16px 18px", marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 22 }}>📧</span>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: COLORS.dark }}>Notificación por correo</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: COLORS.gray }}>Se enviará confirmación automáticamente a:</p>
              </div>
            </div>
            <div style={{ background: "white", borderRadius: 12, padding: "11px 14px", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 16 }}>✉️</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.green, wordBreak: "break-all" }}>{NOTIFY_EMAIL}</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setStep(3)} style={{ ...btnStyle, background: "#F3F4F6", color: COLORS.dark, flex: "0 0 80px" }}>← Atrás</button>
            <button onClick={() => setStep(5)}
              style={{ ...btnStyle, flex: 1, background: `linear-gradient(135deg,${COLORS.green},${COLORS.greenMid})`, boxShadow: "0 4px 16px rgba(27,168,160,0.4)" }}>
              Ir a Pagar →
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: PayPal */}
      {step === 5 && (
        <div>
          {/* PayPal header */}
          <div style={{ background: "#003087", borderRadius: 20, padding: "22px 20px", marginBottom: 18, textAlign: "center" }}>
            <div style={{ marginBottom: 8 }}>
              {/* PayPal logo SVG */}
              <svg width="120" height="32" viewBox="0 0 120 32" fill="none">
                <text x="0" y="26" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="28" fill="#009CDE">Pay</text>
                <text x="44" y="26" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="28" fill="#012169">Pal</text>
              </svg>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, margin: 0 }}>Pago seguro · Cifrado SSL 256-bit</p>
          </div>

          {/* Amount */}
          <div style={{ background: "white", borderRadius: 18, padding: "18px 20px", marginBottom: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #F3F4F6" }}>
              <span style={{ fontSize: 13, color: COLORS.gray }}>Consulta veterinaria</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.dark }}>$25.000</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #F3F4F6" }}>
              <span style={{ fontSize: 13, color: COLORS.gray }}>Reserva de cita</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.dark }}>$5.000</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: COLORS.dark }}>Total a pagar</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: "#003087" }}>$30.000</span>
            </div>
          </div>

          {/* PayPal login form */}
          <div style={{ background: "white", borderRadius: 18, padding: "20px", marginBottom: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <p style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: COLORS.dark }}>Inicia sesión en PayPal</p>
            <label style={{ ...labelStyle, color: COLORS.gray }}>Correo electrónico de PayPal</label>
            <input style={{ ...inputStyle, border: "2px solid #009CDE" }} placeholder="ejemplo@correo.com"
              value={form.paypalEmail || ""} onChange={e => setForm({ ...form, paypalEmail: e.target.value })} />
            <label style={{ ...labelStyle, color: COLORS.gray }}>Contraseña</label>
            <input type="password" style={{ ...inputStyle, border: "2px solid #009CDE" }} placeholder="••••••••"
              value={form.paypalPass || ""} onChange={e => setForm({ ...form, paypalPass: e.target.value })} />
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, border: "2px solid #009CDE", background: form.savePaypal ? "#009CDE" : "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                onClick={() => setForm({ ...form, savePaypal: !form.savePaypal })}>
                {form.savePaypal && <span style={{ color: "white", fontSize: 10, fontWeight: 800 }}>✓</span>}
              </div>
              <span style={{ fontSize: 12, color: COLORS.gray }}>Recordar mis datos para futuras citas</span>
            </div>

            {/* PayPal pay button */}
            <button
              onClick={() => { if (form.paypalEmail && form.paypalPass) handleConfirm(); }}
              disabled={sending || !form.paypalEmail || !form.paypalPass}
              style={{
                display: "block", width: "100%", padding: "14px",
                background: form.paypalEmail && form.paypalPass ? "#009CDE" : "#B0D4EC",
                color: "white", border: "none", borderRadius: 14,
                fontSize: 15, fontWeight: 800, cursor: form.paypalEmail && form.paypalPass ? "pointer" : "default",
                boxShadow: form.paypalEmail && form.paypalPass ? "0 4px 16px rgba(0,156,222,0.4)" : "none",
                letterSpacing: 0.3,
                marginBottom: 12,
              }}>
              {sending ? "⏳ Procesando pago..." : "💳 Pagar con PayPal"}
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0 12px" }}>
              <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
              <span style={{ fontSize: 11, color: COLORS.gray }}>o paga como invitado</span>
              <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
            </div>

            <button
              onClick={() => { if (!sending) handleConfirm(); }}
              disabled={sending}
              style={{ display: "block", width: "100%", padding: "13px", background: "white", color: "#003087", border: "2px solid #003087", borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
              {sending ? "⏳ Procesando..." : "💳 Pagar con tarjeta"}
            </button>
          </div>

          {/* Security badges */}
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 18 }}>
            {["🔒 SSL Seguro", "🛡️ Protegido", "✅ PayPal"].map(b => (
              <div key={b} style={{ fontSize: 11, color: COLORS.gray, display: "flex", alignItems: "center", gap: 4, fontWeight: 600 }}>{b}</div>
            ))}
          </div>

          <button onClick={() => setStep(4)} style={{ ...btnStyle, background: "#F3F4F6", color: COLORS.dark }}>← Volver al resumen</button>
        </div>
      )}
    </div>
  );
}

function AsesoriasScreen() {
  const [selected, setSelected] = useState(null);
  const topics = [
    { icon: "🍎", title: "Nutrición", desc: "Dietas y alimentación balanceada" },
    { icon: "💊", title: "Medicamentos", desc: "Dosis y tratamientos seguros" },
    { icon: "🧬", title: "Vacunas", desc: "Calendarios y refuerzos" },
    { icon: "🐣", title: "Cuidado cachorro", desc: "Primeros meses de vida" },
    { icon: "😰", title: "Comportamiento", desc: "Ansiedad y conducta" },
    { icon: "✂️", title: "Grooming", desc: "Higiene y estética" },
  ];
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: COLORS.dark, margin: "24px 0 6px" }}>💬 Asesorías</h2>
      <p style={{ color: COLORS.gray, fontSize: 14, margin: "0 0 22px" }}>Elige el tema que más te interesa</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {topics.map((t) => (
          <button key={t.title} onClick={() => setSelected(selected === t.title ? null : t.title)}
            style={{ background: selected === t.title ? COLORS.greenLight : "white", border: `2px solid ${selected === t.title ? COLORS.green : "#E5E7EB"}`, borderRadius: 18, padding: "18px 14px", textAlign: "left", cursor: "pointer", transition: "all 0.2s" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{t.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: selected === t.title ? COLORS.green : COLORS.dark }}>{t.title}</div>
            <div style={{ fontSize: 11, color: COLORS.gray, marginTop: 3 }}>{t.desc}</div>
          </button>
        ))}
      </div>
      {selected && (
        <div style={{ marginTop: 20, background: "white", borderRadius: 20, padding: 20, boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>
          <p style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 700, color: COLORS.dark }}>Iniciar asesoría: {selected}</p>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="tel:+56939262666" style={{ flex: 1, textDecoration: "none" }}>
              <button style={{ ...btnStyle, background: COLORS.green, padding: "12px 0", fontSize: 13, width: "100%" }}>📞 Llamada</button>
            </a>
            <a href="https://wa.me/56939262666" target="_blank" rel="noreferrer" style={{ flex: 1, textDecoration: "none" }}>
              <button style={{ ...btnStyle, background: "#25D366", padding: "12px 0", fontSize: 13, width: "100%" }}>💬 WhatsApp</button>
            </a>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 12, color: COLORS.gray, textAlign: "center" }}>📱 +569 3926 2666 · Tiempo de espera estimado: ~5 min</p>
        </div>
      )}
    </div>
  );
}

function AtencionScreen() {
  const treatments = [
    { icon: "🩺", label: "Consulta General", price: "$35.000" },
    { icon: "💉", label: "Vacunación", price: "$25.000" },
    { icon: "🔬", label: "Exámenes de Lab", price: "$60.000" },
    { icon: "🦷", label: "Limpieza Dental", price: "$80.000" },
    { icon: "🐾", label: "Cirugía Menor", price: "$150.000" },
    { icon: "🛁", label: "Baño y Peluquería", price: "$40.000" },
  ];
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: COLORS.dark, margin: "24px 0 6px" }}>🩺 Atención Médica</h2>
      <p style={{ color: COLORS.gray, fontSize: 14, margin: "0 0 22px" }}>Servicios disponibles en clínica</p>
      {treatments.map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", background: "white", borderRadius: 16, padding: "16px 18px", marginBottom: 10, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <span style={{ fontSize: 26, marginRight: 14 }}>{t.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.dark }}>{t.label}</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.green }}>{t.price}</div>
        </div>
      ))}
      <div style={{ background: COLORS.greenLight, borderRadius: 18, padding: 18, marginTop: 10 }}>
        <p style={{ margin: 0, fontSize: 13, color: COLORS.green, fontWeight: 600 }}>
          🏥 Clínica abierta Lunes–Sábado, 8 AM – 7 PM
        </p>
      </div>
    </div>
  );
}

function UrgenciasScreen() {
  const [called, setCalled] = useState(false);
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ background: "linear-gradient(135deg, #D9372A, #FF6B5B)", borderRadius: 24, padding: "28px 24px", marginTop: 24, textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 52, marginBottom: 12 }}>🚨</div>
        <h2 style={{ color: "white", fontSize: 22, margin: "0 0 8px", fontWeight: 800 }}>Línea de Urgencias</h2>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, margin: "0 0 20px" }}>Disponible las 24 horas, los 7 días</p>
        <a href="tel:+56939262666" style={{ textDecoration: "none" }}>
          <button onClick={() => setCalled(true)}
            style={{ background: "white", color: "#D9372A", border: "none", borderRadius: 14, padding: "14px 28px", fontWeight: 800, fontSize: 16, cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}>
            📞 Llamar ahora
          </button>
        </a>
        {called && <p style={{ color: "white", marginTop: 14, fontSize: 13, fontWeight: 600 }}>✅ Conectando con urgencias... +569 3926 2666</p>}
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.dark, margin: "0 0 14px" }}>Señales de urgencia</h3>
      {[
        ["😵", "Pérdida de consciencia o convulsiones"],
        ["🩸", "Sangrado que no se detiene"],
        ["🌡️", "Fiebre muy alta o hipotermia"],
        ["🫁", "Dificultad para respirar"],
        ["🤢", "Vómito o diarrea con sangre"],
        ["🐾", "Heridas profundas o fracturas"],
      ].map(([icon, txt]) => (
        <div key={txt} style={{ display: "flex", gap: 12, alignItems: "center", background: "#FDECEB", borderRadius: 14, padding: "12px 16px", marginBottom: 8 }}>
          <span style={{ fontSize: 22 }}>{icon}</span>
          <span style={{ fontSize: 13, color: "#7A1C14", fontWeight: 500 }}>{txt}</span>
        </div>
      ))}
    </div>
  );
}

function PerfilScreen() {
  return (
    <div style={{ padding: "0 20px 100px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 0 24px" }}>
        <div style={{ width: 80, height: 80, background: COLORS.greenLight, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, marginBottom: 12 }}>🐾</div>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: COLORS.dark }}>Mi Perfil</h2>
        <p style={{ margin: "4px 0 0", color: COLORS.gray, fontSize: 13 }}>Dueño de mascotas</p>
      </div>
      {[
        { icon: "🐶", label: "Mis mascotas", val: "2 registradas" },
        { icon: "📅", label: "Próxima cita", val: "Sin citas" },
        { icon: "📋", label: "Historial médico", val: "Ver historial" },
        { icon: "🔔", label: "Notificaciones", val: "Activadas" },
        { icon: "❓", label: "Ayuda", val: "Soporte" },
      ].map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", background: "white", borderRadius: 16, padding: "16px 18px", marginBottom: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", cursor: "pointer" }}>
          <span style={{ fontSize: 22, marginRight: 14 }}>{item.icon}</span>
          <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: COLORS.dark }}>{item.label}</span>
          <span style={{ fontSize: 13, color: COLORS.gray }}>{item.val} ›</span>
        </div>
      ))}
    </div>
  );
}

const labelStyle = { display: "block", fontSize: 13, fontWeight: 700, color: COLORS.dark, marginBottom: 8 };
const inputStyle = { display: "block", width: "100%", padding: "13px 16px", borderRadius: 14, border: "2px solid #E5E7EB", fontSize: 14, marginBottom: 18, boxSizing: "border-box", outline: "none", fontFamily: "inherit" };
const btnStyle = { display: "block", width: "100%", padding: "14px", background: COLORS.green, color: "white", border: "none", borderRadius: 14, fontSize: 15, fontWeight: 700, cursor: "pointer", textAlign: "center" };

const navItems = [
  { id: "home", icon: "🏠", label: "Inicio" },
  { id: "agendar", icon: "📅", label: "Citas" },
  { id: "asesorias", icon: "💬", label: "Asesorías" },
  { id: "urgencias", icon: "🚨", label: "Urgencias" },
  { id: "perfil", icon: "👤", label: "Perfil" },
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [activeService, setActiveService] = useState(null);
  const [navScreen, setNavScreen] = useState("home");

  const goToNav = (id) => {
    setNavScreen(id);
    setScreen(id);
    setActiveService(id === "home" ? null : id);
  };

  const currentNav = screen === "home" ? "home" : activeService || navScreen;

  return (
    <div style={{
      maxWidth: 420,
      margin: "0 auto",
      minHeight: "100vh",
      background: COLORS.white,
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      position: "relative",
      boxShadow: "0 0 40px rgba(0,0,0,0.12)",
    }}>
      {/* Top bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 20px 12px",
        background: "white",
        position: "sticky", top: 0, zIndex: 100,
        borderBottom: "1px solid #F0F0F0",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <PawLogo />
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.dark, lineHeight: 1 }}>Veterinaria Kim</div>
            <div style={{ fontSize: 10, color: COLORS.green, fontWeight: 600 }}>● Abierto ahora</div>
          </div>
        </div>
        <button style={{ background: COLORS.orangeLight, border: "none", borderRadius: 12, padding: "8px 12px", fontSize: 18, cursor: "pointer" }}>🔔</button>
      </div>

      {/* Main content */}
      <div>
        {(screen === "home") && <HomeScreen setScreen={setScreen} setActiveService={setActiveService} />}
        {(screen === "service" && activeService === "agendar") && <AgendarScreen onBack={() => { setScreen("home"); setNavScreen("home"); }} />}
        {(screen === "service" && activeService === "asesorias") && <AsesoriasScreen />}
        {(screen === "service" && activeService === "atencion") && <AtencionScreen />}
        {(screen === "service" && activeService === "urgencias") && <UrgenciasScreen />}
        {(screen === "agendar") && <AgendarScreen onBack={() => goToNav("home")} />}
        {(screen === "asesorias") && <AsesoriasScreen />}
        {(screen === "urgencias") && <UrgenciasScreen />}
        {(screen === "perfil") && <PerfilScreen />}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420,
        background: "white",
        borderTop: "1px solid #F0F0F0",
        display: "flex",
        padding: "8px 0 12px",
        zIndex: 200,
        boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
      }}>
        {navItems.map(n => (
          <button key={n.id} onClick={() => goToNav(n.id)}
            style={{
              flex: 1, background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 0",
            }}>
            <div style={{
              fontSize: 22,
              filter: currentNav === n.id ? "none" : "grayscale(1) opacity(0.45)",
              transform: currentNav === n.id ? "scale(1.2)" : "scale(1)",
              transition: "all 0.2s",
            }}>
              {n.icon}
            </div>
            <div style={{ fontSize: 10, fontWeight: currentNav === n.id ? 700 : 500, color: currentNav === n.id ? COLORS.green : COLORS.gray }}>
              {n.label}
            </div>
            {currentNav === n.id && <div style={{ width: 20, height: 3, background: COLORS.green, borderRadius: 99 }} />}
          </button>
        ))}
      </div>
    </div>
  );
}

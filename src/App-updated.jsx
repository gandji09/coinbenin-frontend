import { useState, useEffect, useRef, useCallback } from "react";

// ─── COLORS (from logo) ───────────────────────────────────
const C = {
  green: "#3DBE29",
  greenDark: "#2A9E19",
  greenLight: "#E8F9E5",
  blue: "#2563EB",
  blueDark: "#1D4ED8",
  blueLight: "#EFF6FF",
  dark: "#0D1B0B",
  darkCard: "#111C0F",
  slate: "#1E293B",
  gray: "#64748B",
  light: "#F0FDF4",
  white: "#FFFFFF",
  border: "#E4F0E1",
  danger: "#EF4444",
  warning: "#F59E0B",
  success: "#22C55E",
};

const formatPrice = (p) => {
  if (p >= 1000000) return `${(p / 1000000).toFixed(1)}M FCFA`;
  if (p >= 1000) return `${Math.round(p / 1000)}k FCFA`;
  return `${p} FCFA`;
};

// ─── SVG LOGO (matches real logo) ────────────────────────
function CBLogo({ size = 40, showText = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
        {/* C - green */}
        <path d="M60 15 A45 45 0 0 0 60 105 L60 88 A28 28 0 0 1 60 32 Z"
          fill="url(#gG)" />
        {/* B - blue */}
        <path d="M60 15 L60 50 L78 50 Q90 50 90 62 Q90 70 82 73 Q92 76 92 88 Q92 105 78 105 L60 105 L60 88 L74 88 Q76 88 76 82 Q76 76 72 76 L60 76 L60 50 Z"
          fill="url(#gB)" />
        <defs>
          <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5DDC3A" />
            <stop offset="100%" stopColor="#2A9E19" />
          </linearGradient>
          <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4B8EF5" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: size * 0.45, letterSpacing: -0.5 }}>
          <span style={{ color: C.green }}>Coin</span>
          <span style={{ color: C.blue }}>Benin</span>
        </span>
      )}
    </div>
  );
}

// ─── ICONS ────────────────────────────────────────────────
const Ico = ({ path, size = 22, color = "currentColor", fill = "none", sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(path) ? path.map((p, i) => <path key={i} d={p} />) : <path d={path} />}
  </svg>
);

const ICONS = {
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
  chat: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  user: ["M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2", "M12 11a4 4 0 100-8 4 4 0 000 8z"],
  plus: "M12 5v14M5 12h14",
  bell: ["M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9", "M13.73 21a2 2 0 01-3.46 0"],
  map: ["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z", "M12 7a3 3 0 100 6 3 3 0 000-6z"],
  left: "M19 12H5M12 19l-7-7 7-7",
  right: "M5 12h14M12 5l7 7-7 7",
  check: "M20 6L9 17l-5-5",
  close: "M18 6L6 18M6 6l12 12",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  eye: ["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M12 9a3 3 0 100 6 3 3 0 000-6z"],
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  wallet: ["M2 7a1 1 0 011-1h18a1 1 0 011 1v14a1 1 0 01-1 1H3a1 1 0 01-1-1V7z", "M16 11h.01"],
  camera: ["M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z", "M12 17a4 4 0 100-8 4 4 0 000 8z"],
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  settings: ["M12 15a3 3 0 100-6 3 3 0 000 6z", "M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"],
  trending: "M23 6l-9.5 9.5-5-5L1 18",
  verified: ["M22 11.08V12a10 10 0 11-5.93-9.14", "M22 4L12 14.01l-3-3"],
  image: "M21 19H3a2 2 0 01-2-2V7a2 2 0 012-2h3l2-3h8l2 3h3a2 2 0 012 2v10a2 2 0 01-2 2z",
  tag: ["M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z", "M7 7h.01"],
  crown: "M2 20h20M5 20V10l7-7 7 7v10",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.7 2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 6a16 16 0 006.09 6.09l1.26-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
};

// ─── MOCK DATA ────────────────────────────────────────────
const CATEGORIES = [
  { id: "immo", name: "Immobilier", emoji: "🏠", color: "#3B82F6", count: 245 },
  { id: "veh", name: "Véhicules", emoji: "🚗", color: "#F59E0B", count: 189 },
  { id: "mode", name: "Mode", emoji: "👗", color: "#EC4899", count: 312 },
  { id: "elec", name: "Électronique", emoji: "📱", color: "#6366F1", count: 427 },
  { id: "emp", name: "Emploi", emoji: "💼", color: "#14B8A6", count: 156 },
  { id: "serv", name: "Services", emoji: "🛠️", color: "#F97316", count: 203 },
  { id: "agri", name: "Agriculture", emoji: "🌾", color: C.green, count: 98 },
  { id: "elev", name: "Élevage", emoji: "🐄", color: "#92400E", count: 42 },
  { id: "autre", name: "Autres", emoji: "📦", color: "#8B5CF6", count: 134 },
];

// ─── MOCK DATA EMPLOI ─────────────────────────────────────
const EMPLOIS = [
  { id: 1, nom: "Kofi Adeola",    photo: "👨🏾", metier: "Plombier",         quartier: "Akpakpa",      experience: 5,  verified: true  },
  { id: 2, nom: "Marie Dossou",   photo: "👩🏾", metier: "Coiffeuse",        quartier: "Cadjehoun",    experience: 3,  verified: true  },
  { id: 3, nom: "Paul Monteiro",  photo: "👨🏾", metier: "Électricien",      quartier: "Fidjrossè",    experience: 8,  verified: true  },
  { id: 4, nom: "Aïcha Sanni",    photo: "👩🏾", metier: "Couturière",       quartier: "Godomey",      experience: 6,  verified: false },
  { id: 5, nom: "Denis Hounsa",   photo: "👨🏾", metier: "Maçon",            quartier: "Zogbo",        experience: 10, verified: true  },
  { id: 6, nom: "Rosine Gbénou",  photo: "👩🏾", metier: "Cuisinière",       quartier: "Cotonou-Centre",experience: 4, verified: true  },
  { id: 7, nom: "Félix Agossou",  photo: "👨🏾", metier: "Carreleur",        quartier: "Agla",         experience: 7,  verified: false },
  { id: 8, nom: "Carine Kparou",  photo: "👩🏾", metier: "Secrétaire",       quartier: "Akpakpa",      experience: 2,  verified: true  },
];

const LISTINGS = [
  { id: 1, title: "iPhone 14 Pro Max 256Go", price: 420000, city: "Cotonou", cat: "Électronique", emoji: "📱", catColor: "#6366F1", seller: "Kofi A.", verified: true, age: "2h", boosted: true, favs: 23, views: 341, condition: "Comme neuf" },
  { id: 2, title: "Appartement F3 Calavi", price: 150000, city: "Abomey-Calavi", cat: "Immobilier", emoji: "🏠", catColor: "#3B82F6", seller: "Marie D.", verified: true, age: "5h", boosted: false, favs: 8, views: 120, condition: "" },
  { id: 3, title: "Toyota Corolla 2019", price: 6500000, city: "Cotonou", cat: "Véhicules", emoji: "🚗", catColor: "#F59E0B", seller: "Paul M.", verified: false, age: "1j", boosted: true, favs: 45, views: 892, condition: "Bon état" },
  { id: 4, title: "Robe Wax Traditionnelle", price: 15000, city: "Porto-Novo", cat: "Mode", emoji: "👗", catColor: "#EC4899", seller: "Aïcha S.", verified: true, age: "3h", boosted: false, favs: 12, views: 78, condition: "Neuf" },
  { id: 5, title: "Laptop HP Pavilion i5 11e Gen", price: 280000, city: "Cotonou", cat: "Électronique", emoji: "💻", catColor: "#6366F1", seller: "Yves K.", verified: true, age: "4h", boosted: false, favs: 19, views: 234, condition: "Très bon" },
  { id: 6, title: "Terrain 500m² bord route Sèmè", price: 3200000, city: "Sèmè-Kpodji", cat: "Immobilier", emoji: "🌍", catColor: "#3B82F6", seller: "Félix A.", verified: true, age: "2j", boosted: true, favs: 31, views: 567, condition: "" },
  { id: 7, title: "Plombier professionnel diplômé", price: 5000, city: "Cotonou", cat: "Services", emoji: "🔧", catColor: "#F97316", seller: "Denis H.", verified: false, age: "6h", boosted: false, favs: 5, views: 45, condition: "" },
  { id: 8, title: "Sac de maïs 25kg producteur", price: 8500, city: "Bohicon", cat: "Agriculture", emoji: "🌽", catColor: C.green, seller: "Rosine B.", verified: true, age: "1j", boosted: false, favs: 3, views: 29, condition: "" },
];

const CITIES = ["Cotonou", "Porto-Novo", "Abomey-Calavi", "Bohicon", "Parakou", "Natitingou", "Lokossa", "Ouidah"];

// ─── SHARED COMPONENTS ───────────────────────────────────

const inp = {
  width: "100%", padding: "13px 14px", borderRadius: 12,
  border: `1.5px solid ${C.border}`, background: "#FAFFFE",
  fontFamily: "'Nunito', sans-serif", fontSize: 14, color: C.slate,
  outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
};

function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</label>}
      <input style={inp} {...props} onFocus={e => e.target.style.borderColor = C.green} onBlur={e => e.target.style.borderColor = C.border} />
    </div>
  );
}

function Btn({ children, variant = "primary", size = "md", full = false, onClick, disabled, style: sx }) {
  const base = {
    border: "none", borderRadius: 14, cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "'Nunito', sans-serif", fontWeight: 800,
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    transition: "all 0.18s", width: full ? "100%" : "auto",
    opacity: disabled ? 0.55 : 1,
    ...(size === "sm" ? { padding: "8px 16px", fontSize: 12 } : size === "lg" ? { padding: "16px 28px", fontSize: 15 } : { padding: "13px 22px", fontSize: 14 }),
  };
  const variants = {
    primary: { background: `linear-gradient(135deg, ${C.green} 0%, ${C.greenDark} 100%)`, color: "#fff", boxShadow: `0 4px 16px ${C.green}44` },
    secondary: { background: `linear-gradient(135deg, ${C.blue} 0%, ${C.blueDark} 100%)`, color: "#fff", boxShadow: `0 4px 16px ${C.blue}44` },
    outline: { background: "#fff", color: C.green, border: `2px solid ${C.green}` },
    ghost: { background: "rgba(61,190,41,0.08)", color: C.green },
    danger: { background: "#FEF2F2", color: C.danger, border: `1.5px solid #FEE2E2` },
    dark: { background: C.dark, color: "#fff" },
  };
  return <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...sx }}>{children}</button>;
}

function Tag({ text, color = C.green, small }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: small ? 9 : 10, fontWeight: 800, padding: small ? "2px 6px" : "3px 8px", borderRadius: 99, background: color + "18", color, fontFamily: "'Nunito', sans-serif", letterSpacing: 0.3 }}>{text}</span>;
}

// ─── SCREENS ─────────────────────────────────────────────

// SPLASH
function Splash({ onDone }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2500),
      setTimeout(() => onDone(), 5000),
    ];
    return () => t.forEach(clearTimeout);
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 200, background: `linear-gradient(160deg, ${C.dark} 0%, #0A2808 60%, #051B1A 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, transition: "opacity 0.6s", opacity: phase === 2 ? 0 : 1 }}>
      <div style={{ transform: `scale(${phase >= 1 ? 1 : 0.3}) rotate(${phase >= 1 ? 0 : -30}deg)`, transition: "all 0.8s cubic-bezier(0.34,1.56,0.64,1)", filter: phase >= 1 ? `drop-shadow(0 0 40px ${C.green}88)` : "none" }}>
        <CBLogo size={96} />
      </div>
      <div style={{ opacity: phase >= 1 ? 1 : 0, transform: `translateY(${phase >= 1 ? 0 : 24}px)`, transition: "all 0.6s 0.2s", textAlign: "center" }}>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: 40, letterSpacing: -1 }}>
          <span style={{ color: C.green }}>Coin</span><span style={{ color: "#fff" }}>Benin</span>
        </div>
        <p style={{ margin: "6px 0 0", fontFamily: "'Nunito', sans-serif", color: "#6B8F67", fontSize: 14 }}>Acheter · Vendre · Prospérer 🇧🇯</p>
      </div>
      <div style={{ position: "absolute", bottom: 60, display: "flex", gap: 8, opacity: phase >= 1 ? 1 : 0, transition: "opacity 0.5s 0.5s" }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: i === 0 ? 24 : 8, height: 8, borderRadius: 4, background: i === 0 ? C.green : "#1E3A1C", transition: "all 0.3s" }} />)}
      </div>
    </div>
  );
}

// AUTH
function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "" });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const submit = () => { setLoading(true); setTimeout(() => { setLoading(false); onLogin({ name: form.firstName || "Utilisateur", email: form.email }); }, 1200); };

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(160deg, ${C.dark} 0%, #0B2209 100%)`, padding: "52px 24px 32px", borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
        <CBLogo size={52} showText />
        <h1 style={{ margin: "20px 0 4px", fontFamily: "'Nunito', sans-serif", fontSize: 26, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>
          {mode === "login" ? "Bon retour 👋" : "Créer un compte 🚀"}
        </h1>
        <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#6B8F67", fontSize: 13 }}>
          {mode === "login" ? "Connectez-vous à CoinBenin" : "Rejoignez des milliers de Béninois"}
        </p>
      </div>

      <div style={{ padding: "24px 20px 40px" }}>
        <div style={{ display: "flex", background: "#E8F5E4", borderRadius: 14, padding: 4, marginBottom: 24, gap: 4 }}>
          {["login", "register"].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "11px 0", borderRadius: 11, border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 13, background: mode === m ? "#fff" : "transparent", color: mode === m ? C.dark : C.gray, boxShadow: mode === m ? "0 2px 10px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}>
              {m === "login" ? "Connexion" : "Inscription"}
            </button>
          ))}
        </div>

        {mode === "register" && (
          <div style={{ display: "flex", gap: 10 }}>
            <Input label="Prénom" placeholder="Kofi" value={form.firstName} onChange={e => set("firstName", e.target.value)} />
            <Input label="Nom" placeholder="Dupont" value={form.lastName} onChange={e => set("lastName", e.target.value)} />
          </div>
        )}
        <Input label="Email" placeholder="votre@email.com" type="email" value={form.email} onChange={e => set("email", e.target.value)} />
        {mode === "register" && <Input label="Téléphone" placeholder="+229 97 000 000" value={form.phone} onChange={e => set("phone", e.target.value)} />}
        <Input label="Mot de passe" placeholder="••••••••" type="password" value={form.password} onChange={e => set("password", e.target.value)} />

        {mode === "login" && <p style={{ textAlign: "right", margin: "-8px 0 16px", fontFamily: "'Nunito', sans-serif", fontSize: 12, color: C.blue, fontWeight: 700, cursor: "pointer" }}>Mot de passe oublié?</p>}

        <Btn full variant="primary" size="lg" onClick={submit} disabled={loading}>
          {loading ? "Connexion en cours..." : mode === "login" ? "Se connecter" : "Créer mon compte"}
        </Btn>

        <div style={{ margin: "20px 0", textAlign: "center" }}>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: C.gray, fontSize: 12, margin: 0 }}>— Ou continuer avec —</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {["📱 MTN MoMo", "💫 Moov Money"].map(btn => (
            <button key={btn} style={{ flex: 1, padding: "12px 0", borderRadius: 12, border: `1.5px solid ${C.border}`, background: "#fff", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray }}>{btn}</button>
          ))}
        </div>

        {mode === "register" && (
          <div style={{ marginTop: 16, background: "#FFFBEB", borderRadius: 12, padding: 12, border: "1px solid #FDE68A" }}>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 12, color: "#92400E" }}>
              🎁 Code parrainage? Entrez <strong>1DAMA</strong> pour 50% sur votre 1ère annonce!
            </p>
            <Input style={{ marginTop: 8, marginBottom: 0 }} placeholder="Code promo (optionnel)" />
          </div>
        )}
      </div>
    </div>
  );
}

// LISTING CARD
function Card({ item, onFav, favs, onOpen }) {
  const isFav = favs.includes(item.id);
  return (
    <div onClick={() => onOpen(item)} style={{ background: "#fff", borderRadius: 18, overflow: "hidden", border: `1px solid ${C.border}`, cursor: "pointer", position: "relative", boxShadow: "0 2px 12px rgba(61,190,41,0.06)", transition: "transform 0.15s" }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {item.boosted && (
        <div style={{ position: "absolute", top: 8, left: 8, zIndex: 2, background: "linear-gradient(90deg, #F59E0B, #EF4444)", color: "#fff", fontSize: 8, fontWeight: 900, padding: "3px 7px", borderRadius: 99 }}>⚡ BOOSTÉ</div>
      )}
      <button onClick={e => { e.stopPropagation(); onFav(item.id); }} style={{ position: "absolute", top: 7, right: 7, zIndex: 2, width: 28, height: 28, borderRadius: 10, border: "none", background: "rgba(255,255,255,0.88)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(3px)" }}>
        <Ico path={ICONS.heart} size={14} color={isFav ? C.danger : "#CBD5E1"} fill={isFav ? C.danger : "none"} />
      </button>
      <div style={{ height: 118, background: `linear-gradient(135deg, ${item.catColor}18, ${C.light})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>{item.emoji}</div>
      <div style={{ padding: "10px 11px 12px" }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: C.slate, lineHeight: 1.3, fontFamily: "'Nunito', sans-serif" }}>{item.title}</p>
        <p style={{ margin: "5px 0 0", fontSize: 15, fontWeight: 900, color: C.green, fontFamily: "'Nunito', sans-serif" }}>{formatPrice(item.price)}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5 }}>
          <Ico path={ICONS.map} size={10} color="#94A3B8" />
          <span style={{ fontSize: 10, color: "#94A3B8", fontFamily: "'Nunito', sans-serif", fontWeight: 600 }}>{item.city}</span>
          {item.verified && <Ico path={ICONS.verified} size={10} color={C.blue} />}
          <span style={{ marginLeft: "auto", fontSize: 10, color: "#CBD5E1", fontFamily: "'Nunito', sans-serif" }}>{item.age}</span>
        </div>
      </div>
    </div>
  );
}

// HOME SCREEN
function Home({ onOpen, onModule, onProposer }) {
  const [favs, setFavs] = useState([1, 3]);
  const [city, setCity] = useState("Cotonou");
  const [activeCat, setActiveCat] = useState(null);
  const [search, setSearch] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleFav = id => setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  const filtered = LISTINGS.filter(l => {
    if (activeCat && l.cat !== activeCat) return false;
    if (search && !l.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(150deg, ${C.dark} 0%, #0B2E09 60%, #062B2A 100%)`, padding: "48px 18px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12, fontWeight: 600 }}>Bonjour 👋</p>
            <h2 style={{ margin: "2px 0 0", fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 19, fontWeight: 900, letterSpacing: -0.3 }}>Bienvenue sur CoinBenin</h2>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={() => setNotifOpen(true)} style={{ width: 38, height: 38, borderRadius: 12, border: "none", background: "rgba(255,255,255,0.08)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <Ico path={ICONS.bell} size={17} color="#fff" />
              <span style={{ position: "absolute", top: 5, right: 5, width: 8, height: 8, borderRadius: 4, background: C.danger, border: `2px solid ${C.dark}` }} />
            </button>
            <CBLogo size={34} />
          </div>
        </div>
        {/* City pills */}
        <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 4, marginBottom: 14, scrollbarWidth: "none" }}>
          {CITIES.slice(0, 6).map(c => (
            <button key={c} onClick={() => setCity(c)} style={{ padding: "5px 13px", borderRadius: 99, border: "none", cursor: "pointer", whiteSpace: "nowrap", background: city === c ? C.green : "rgba(255,255,255,0.08)", color: city === c ? "#fff" : "#6B8F67", fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, transition: "all 0.2s" }}>{c}</button>
          ))}
        </div>
        {/* Search */}
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ flex: 1, display: "flex", gap: 8, alignItems: "center", background: "rgba(255,255,255,0.95)", borderRadius: 14, padding: "11px 14px", boxShadow: `0 4px 20px rgba(0,0,0,0.25)` }}>
            <Ico path={ICONS.search} size={16} color="#94A3B8" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une annonce..." style={{ border: "none", outline: "none", flex: 1, fontFamily: "'Nunito', sans-serif", fontSize: 13, background: "transparent", color: C.slate }} />
          </div>
          <button style={{ width: 44, height: 44, borderRadius: 13, border: "none", background: C.green, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 14px ${C.green}55`, flexShrink: 0 }}>
            <Ico path={ICONS.filter} size={17} color="#fff" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "18px 0 6px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 18px", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 16, fontWeight: 900, color: C.slate }}>Catégories</h3>
          <button onClick={() => setActiveCat(null)} style={{ border: "none", background: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 12, color: C.blue, fontWeight: 700 }}>Tout voir</button>
        </div>
        <div style={{ display: "flex", gap: 10, paddingLeft: 18, overflowX: "auto", paddingBottom: 6, paddingRight: 18, scrollbarWidth: "none" }}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => {
              if (cat.id === "emp")  { onModule && onModule("emp");  return; }
              if (cat.id === "elev") { onModule && onModule("elev"); return; }
              if (cat.id === "agri") { onModule && onModule("agri"); return; }
              setActiveCat(activeCat === cat.name ? null : cat.name);
            }} style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, padding: "11px 13px", borderRadius: 16, border: "none", cursor: "pointer", background: activeCat === cat.name ? cat.color : "#fff", boxShadow: activeCat === cat.name ? `0 4px 16px ${cat.color}44` : `0 2px 8px rgba(0,0,0,0.05)`, transition: "all 0.2s", minWidth: 66 }}>
              <span style={{ fontSize: 24 }}>{cat.emoji}</span>
              <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 10, fontWeight: 800, color: activeCat === cat.name ? "#fff" : C.gray, textAlign: "center", lineHeight: 1.2 }}>{cat.name}</span>
            </button>
          ))}
          {/* Bouton proposer nouveau domaine */}
          <button onClick={() => onProposer && onProposer()} style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, padding: "11px 13px", borderRadius: 16, border: `2px dashed ${C.border}`, cursor: "pointer", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", transition: "all 0.2s", minWidth: 66 }}>
            <span style={{ fontSize: 24 }}>➕</span>
            <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 10, fontWeight: 800, color: C.gray, textAlign: "center", lineHeight: 1.2 }}>Proposer</span>
          </button>
        </div>
      </div>

      {/* Promo Banner */}
      <div style={{ margin: "6px 18px 0", borderRadius: 20, background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.blue} 100%)`, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", right: -15, top: -15, width: 90, height: 90, borderRadius: 45, background: "rgba(255,255,255,0.07)" }} />
        <div style={{ position: "absolute", right: 40, bottom: -20, width: 60, height: 60, borderRadius: 30, background: "rgba(255,255,255,0.05)" }} />
        <div>
          <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.75)", fontWeight: 800, letterSpacing: 1 }}>CODE PROMO EXCLUSIF</p>
          <h3 style={{ margin: "2px 0 3px", fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 24, fontWeight: 900, letterSpacing: -0.5 }}>1DAMA 🎁</h3>
          <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.75)" }}>50% sur votre 1ère annonce!</p>
        </div>
        <Btn variant="dark" size="sm" sx={{ background: "rgba(255,255,255,0.18)", color: "#fff", backdropFilter: "blur(8px)" }}>Utiliser</Btn>
      </div>

      {/* Listings */}
      <div style={{ padding: "18px 18px 100px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 16, fontWeight: 900, color: C.slate }}>
            {activeCat || "Dernières annonces"} <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600 }}>({filtered.length})</span>
          </h3>
          <Tag text="🔴 En direct" color={C.danger} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
          {filtered.map(item => <Card key={item.id} item={item} onFav={toggleFav} favs={favs} onOpen={onOpen} />)}
        </div>
      </div>

      {/* Notif sheet */}
      {notifOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setNotifOpen(false)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "20px 20px 40px" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900 }}>Notifications</h3>
              <button onClick={() => setNotifOpen(false)} style={{ border: "none", background: "none", cursor: "pointer" }}><Ico path={ICONS.close} size={20} color="#94A3B8" /></button>
            </div>
            {[
              { icon: "💬", text: "Kofi A. vous a envoyé un message", t: "10 min", new: true },
              { icon: "❤️", text: "5 nouvelles personnes ont liké votre annonce", t: "1h", new: true },
              { icon: "✅", text: "Votre KYC a été validé avec succès!", t: "2h", new: false },
              { icon: "🚀", text: "Votre annonce iPhone est maintenant boostée", t: "Hier", new: false },
            ].map((n, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.border}`, alignItems: "flex-start" }}>
                <span style={{ fontSize: 26, flexShrink: 0 }}>{n.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.slate, fontWeight: n.new ? 700 : 400 }}>{n.text}</p>
                  <p style={{ margin: "2px 0 0", fontFamily: "'Nunito', sans-serif", fontSize: 10, color: "#94A3B8" }}>Il y a {n.t}</p>
                </div>
                {n.new && <div style={{ width: 8, height: 8, borderRadius: 4, background: C.green, flexShrink: 0, marginTop: 5 }} />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// LISTING DETAIL
function Detail({ item, onBack }) {
  const [fav, setFav] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [msg, setMsg] = useState("");
  if (!item) return null;

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ height: 240, background: `linear-gradient(135deg, ${item.catColor}22, ${C.light})`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90 }}>
        {item.emoji}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "46px 16px 0", display: "flex", justifyContent: "space-between" }}>
          <button onClick={onBack} style={{ width: 38, height: 38, borderRadius: 12, border: "none", background: "rgba(255,255,255,0.88)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(6px)" }}>
            <Ico path={ICONS.left} size={17} color={C.slate} />
          </button>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ width: 38, height: 38, borderRadius: 12, border: "none", background: "rgba(255,255,255,0.88)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ico path={ICONS.send} size={17} color={C.slate} />
            </button>
            <button onClick={() => setFav(!fav)} style={{ width: 38, height: 38, borderRadius: 12, border: "none", background: "rgba(255,255,255,0.88)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ico path={ICONS.heart} size={17} color={fav ? C.danger : C.slate} fill={fav ? C.danger : "none"} />
            </button>
          </div>
        </div>
        {item.boosted && <div style={{ position: "absolute", bottom: 10, left: 12, background: "linear-gradient(90deg,#F59E0B,#EF4444)", color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 9px", borderRadius: 99 }}>⚡ ANNONCE BOOSTÉE</div>}
      </div>

      <div style={{ padding: "18px 18px 120px" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
          <Tag text={item.cat} color={item.catColor} />
          <Tag text={item.city} color={C.blue} />
          {item.condition && <Tag text={item.condition} color={C.green} />}
        </div>
        <h1 style={{ margin: "0 0 6px", fontFamily: "'Nunito', sans-serif", fontSize: 21, fontWeight: 900, color: C.slate, lineHeight: 1.2 }}>{item.title}</h1>
        <p style={{ margin: "0 0 16px", fontFamily: "'Nunito', sans-serif", fontSize: 28, fontWeight: 900, color: C.green }}>{formatPrice(item.price)}</p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {[{ icon: ICONS.eye, val: item.views, lab: "vues" }, { icon: ICONS.heart, val: item.favs, lab: "favoris" }, { icon: ICONS.map, val: item.city, lab: "" }].map((s, i) => (
            <div key={i} style={{ flex: 1, background: "#fff", borderRadius: 12, padding: "10px 8px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", border: `1px solid ${C.border}` }}>
              <Ico path={s.icon} size={15} color="#94A3B8" />
              <p style={{ margin: "3px 0 0", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 900, color: C.slate }}>{s.val}</p>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 9, color: "#94A3B8", textTransform: "uppercase", letterSpacing: 0.3 }}>{s.lab}</p>
            </div>
          ))}
        </div>

        {/* Seller */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 14, marginBottom: 14, display: "flex", alignItems: "center", gap: 12, border: `1px solid ${C.border}` }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: `linear-gradient(135deg,${C.green},${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 900, color: "#fff", fontFamily: "'Nunito', sans-serif", flexShrink: 0 }}>{item.seller[0]}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 800, color: C.slate }}>{item.seller}</span>
              {item.verified && <Ico path={ICONS.verified} size={13} color={C.blue} />}
            </div>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "#94A3B8" }}>Membre vérifié · Publié {item.age}</p>
          </div>
          <div style={{ display: "flex" }}>{[1,2,3,4,5].map(s => <Ico key={s} path={ICONS.star} size={11} color="#F59E0B" fill={s <= 4 ? "#F59E0B" : "none"} />)}</div>
        </div>

        {/* Description */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 14, marginBottom: 14, border: `1px solid ${C.border}` }}>
          <h3 style={{ margin: "0 0 8px", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 800, color: C.slate, textTransform: "uppercase", letterSpacing: 0.5 }}>Description</h3>
          <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray, lineHeight: 1.65 }}>Article en excellent état, peu utilisé. Toutes les fonctionnalités sont parfaites. Possibilité de tester avant l'achat. Livraison possible sur Cotonou. Prix ferme. Appel uniquement entre 8h-20h.</p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ position: "sticky", bottom: 0, background: "#fff", padding: "12px 18px 26px", boxShadow: "0 -4px 20px rgba(0,0,0,0.07)", display: "flex", gap: 10, borderTop: `1px solid ${C.border}` }}>
        <button onClick={() => setChatOpen(true)} style={{ flex: 1, padding: "13px 0", borderRadius: 14, border: `1.5px solid ${C.border}`, background: "#fff", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 13, color: C.slate, display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
          <Ico path={ICONS.chat} size={15} color={C.blue} />Contacter
        </button>
        <Btn full variant="primary" size="md" style={{ flex: 2 }}>💳 Payer maintenant</Btn>
      </div>

      {/* Chat Sheet */}
      {chatOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setChatOpen(false)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "20px 20px 32px" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 900 }}>Message à {item.seller}</h3>
              <button onClick={() => setChatOpen(false)} style={{ border: "none", background: "none", cursor: "pointer" }}><Ico path={ICONS.close} size={20} color="#94A3B8" /></button>
            </div>
            {["L'article est encore disponible?", "Quel est le prix final?", "Livraison possible?"].map(q => (
              <button key={q} onClick={() => setMsg(q)} style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 12px", marginBottom: 7, borderRadius: 11, border: `1.5px solid ${msg === q ? C.green : C.border}`, background: msg === q ? C.greenLight : "#FAFFFE", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray, fontWeight: 600 }}>{q}</button>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Votre message..." style={{ ...inp, flex: 1, padding: "12px 13px" }} />
              <button style={{ width: 46, height: 46, borderRadius: 13, border: "none", background: C.green, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 3px 12px ${C.green}44` }}>
                <Ico path={ICONS.send} size={16} color="#fff" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// POST SCREEN
function Post({ onBack }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ title: "", price: "", cat: "", city: "", desc: "" });
  const [plan, setPlan] = useState("free");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const plans = [
    { id: "free", name: "Gratuit", price: "0 FCFA", desc: "1 annonce standard · 3 max", color: "#94A3B8", icon: "🆓" },
    { id: "boost", name: "Boosté", price: "2 500 FCFA", desc: "Annonce en avant 7 jours", color: C.warning, icon: "⚡" },
    { id: "urgent", name: "Urgent", price: "5 000 FCFA", desc: "Badge urgent + homepage", color: C.danger, icon: "🔥" },
  ];

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 11, border: "none", background: "rgba(255,255,255,0.1)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ico path={ICONS.left} size={15} color="#fff" />
          </button>
          <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 18, fontWeight: 900 }}>Publier une annonce</h2>
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {[1, 2, 3].map(s => <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: s <= step ? C.green : "rgba(255,255,255,0.15)", transition: "background 0.3s" }} />)}
        </div>
        <p style={{ margin: "7px 0 0", fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "#5A8056" }}>Étape {step} sur 3 · {["Détails", "Photos & Description", "Plan de publication"][step - 1]}</p>
      </div>

      <div style={{ padding: "22px 18px 100px" }}>
        {step === 1 && <>
          <Input label="Titre de l'annonce *" placeholder="Ex: iPhone 14 Pro 256Go" value={form.title} onChange={e => set("title", e.target.value)} />
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 7, textTransform: "uppercase", letterSpacing: 0.5 }}>Prix (FCFA) *</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="number" value={form.price} onChange={e => set("price", e.target.value)} placeholder="Ex: 150000" style={{ ...inp, flex: 1 }} />
              <button style={{ padding: "13px 14px", borderRadius: 12, border: `1.5px solid ${C.border}`, background: "#fff", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, color: C.gray, whiteSpace: "nowrap" }}>À débattre</button>
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Catégorie *</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
              {CATEGORIES.map(cat => (
                <button key={cat.id} onClick={() => set("cat", cat.name)} style={{ padding: "11px 10px", borderRadius: 13, border: `2px solid ${form.cat === cat.name ? cat.color : C.border}`, background: form.cat === cat.name ? cat.color + "14" : "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, transition: "all 0.2s" }}>
                  <span style={{ fontSize: 18 }}>{cat.emoji}</span>
                  <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, color: form.cat === cat.name ? cat.color : C.gray }}>{cat.name}</span>
                  {form.cat === cat.name && <Ico path={ICONS.check} size={12} color={cat.color} style={{ marginLeft: "auto" }} />}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Ville *</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {CITIES.map(c => <button key={c} onClick={() => set("city", c)} style={{ padding: "7px 13px", borderRadius: 99, border: "none", cursor: "pointer", background: form.city === c ? C.blue : "#F1F5F9", color: form.city === c ? "#fff" : C.gray, fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, transition: "all 0.2s" }}>{c}</button>)}
            </div>
          </div>
        </>}

        {step === 2 && <>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 9, textTransform: "uppercase", letterSpacing: 0.5 }}>Photos (max 5)</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9 }}>
              {[0, 1, 2, 3, 4].map(i => (
                <div key={i} style={{ aspectRatio: "1", borderRadius: 14, border: `2px dashed ${C.border}`, background: "#FAFFFE", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", gap: 3 }}>
                  {i === 0 ? <><Ico path={ICONS.camera} size={22} color="#94A3B8" /><span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 9, color: "#94A3B8", fontWeight: 700 }}>Principale</span></> : <Ico path={ICONS.plus} size={18} color="#CBD5E1" />}
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 7, textTransform: "uppercase", letterSpacing: 0.5 }}>Description *</label>
            <textarea value={form.desc} onChange={e => set("desc", e.target.value)} placeholder="Décrivez votre article: état, caractéristiques, raison de vente..." rows={5} style={{ ...inp, resize: "vertical", lineHeight: 1.5 }} />
          </div>
          <div>
            <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>État</label>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {["Neuf", "Comme neuf", "Très bon", "Bon état", "Acceptable"].map(e => (
                <button key={e} style={{ padding: "7px 13px", borderRadius: 99, border: `1.5px solid ${C.border}`, background: "#fff", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, color: C.gray }}>{e}</button>
              ))}
            </div>
          </div>
        </>}

        {step === 3 && <>
          <div style={{ background: C.greenLight, borderRadius: 14, padding: "12px 14px", marginBottom: 18, display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: 20 }}>📊</span>
            <div>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 800, color: C.greenDark }}>Annonces gratuites restantes: <span style={{ color: C.green }}>2/3</span></p>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "#5A8056" }}>Passez Pro pour poster sans limite!</p>
            </div>
          </div>
          {plans.map(p => (
            <div key={p.id} onClick={() => setPlan(p.id)} style={{ padding: 15, borderRadius: 16, border: `2px solid ${plan === p.id ? p.color : C.border}`, background: plan === p.id ? p.color + "0E" : "#fff", cursor: "pointer", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 24 }}>{p.icon}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 800, color: plan === p.id ? p.color : C.slate }}>{p.name}</span>
                    {plan === p.id && <Ico path={ICONS.check} size={14} color={p.color} />}
                  </div>
                  <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: C.gray }}>{p.desc}</span>
                </div>
              </div>
              <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 900, color: plan === p.id ? p.color : C.slate }}>{p.price}</span>
            </div>
          ))}
          <div style={{ background: "#fff", borderRadius: 16, padding: 14, marginTop: 8, border: `1px solid ${C.border}` }}>
            <p style={{ margin: "0 0 10px", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 800, color: C.gray, textTransform: "uppercase", letterSpacing: 0.5 }}>Mode de paiement</p>
            {["💰 Wallet CoinBenin (45 250 FCFA)", "📱 MTN MoMo", "📲 Moov Money", "💳 CinetPay"].map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: i < 3 ? `1px solid ${C.border}` : "none" }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: i === 0 ? C.green : "#E2E8F0", border: i !== 0 ? "2px solid #CBD5E1" : "none" }} />
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray }}>{m}</span>
              </div>
            ))}
          </div>
        </>}

        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          {step > 1 && <Btn variant="outline" size="md" onClick={() => setStep(s => s - 1)}>← Retour</Btn>}
          <Btn full variant="primary" size="md" onClick={() => step < 3 ? setStep(s => s + 1) : null}>
            {step === 3 ? "✅ Publier maintenant" : "Continuer →"}
          </Btn>
        </div>
      </div>
    </div>
  );
}

// MESSAGES SCREEN
const MSGS = [
  { id: 1, name: "Kofi A.", msg: "Le téléphone est encore dispo?", t: "10:24", unread: 2, emoji: "📱" },
  { id: 2, name: "Marie D.", msg: "Vous pouvez visiter demain à 10h", t: "Hier", unread: 0, emoji: "🏠" },
  { id: 3, name: "Paul M.", msg: "Prix négociable. Appelez-moi svp", t: "Hier", unread: 1, emoji: "🚗" },
];

function Messages() {
  const [active, setActive] = useState(null);
  const [newMsg, setNewMsg] = useState("");
  const [history, setHistory] = useState([
    { from: "them", text: "Le téléphone est encore disponible?", t: "10:22" },
    { from: "me", text: "Oui, toujours dispo! Passez demain matin.", t: "10:23" },
    { from: "them", text: "Super! C'est quoi le prix final?", t: "10:24" },
  ]);

  const send = () => {
    if (!newMsg.trim()) return;
    setHistory(h => [...h, { from: "me", text: newMsg, t: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) }]);
    setNewMsg("");
  };

  if (active) return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => setActive(null)} style={{ width: 36, height: 36, borderRadius: 11, border: "none", background: "rgba(255,255,255,0.1)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ico path={ICONS.left} size={15} color="#fff" />
        </button>
        <div style={{ width: 40, height: 40, borderRadius: 13, background: `linear-gradient(135deg,${C.green},${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{active.emoji}</div>
        <div>
          <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontWeight: 800, color: "#fff", fontSize: 14 }}>{active.name}</p>
          <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: C.green, fontSize: 11 }}>● En ligne</p>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <Ico path={ICONS.phone} size={18} color="#fff" />
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        <div style={{ background: "#E8F0E7", borderRadius: 12, padding: "9px 13px", marginBottom: 14, textAlign: "center" }}>
          <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: C.gray, fontWeight: 600 }}>Annonce: {active.emoji} · {active.name}</span>
        </div>
        {history.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start", marginBottom: 9 }}>
            <div style={{ maxWidth: "74%", padding: "10px 13px", borderRadius: m.from === "me" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.from === "me" ? `linear-gradient(135deg,${C.green},${C.greenDark})` : "#fff", color: m.from === "me" ? "#fff" : C.slate, fontFamily: "'Nunito', sans-serif", fontSize: 13, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: m.from !== "me" ? `1px solid ${C.border}` : "none" }}>
              <p style={{ margin: "0 0 3px" }}>{m.text}</p>
              <span style={{ fontSize: 10, opacity: 0.7 }}>{m.t}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: "11px 14px 26px", background: "#fff", borderTop: `1px solid ${C.border}`, display: "flex", gap: 9 }}>
        <input value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Message..." style={{ ...inp, flex: 1, padding: "11px 13px" }} />
        <button onClick={send} style={{ width: 46, height: 46, borderRadius: 13, border: "none", background: C.green, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 3px 12px ${C.green}44` }}>
          <Ico path={ICONS.send} size={16} color="#fff" />
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 22px" }}>
        <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 20, fontWeight: 900 }}>Messages</h2>
        <p style={{ margin: "4px 0 0", fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12 }}>{MSGS.filter(m => m.unread > 0).length} non lus</p>
      </div>
      <div style={{ padding: "14px 18px 100px" }}>
        {MSGS.map(m => (
          <div key={m.id} onClick={() => setActive(m)} style={{ display: "flex", gap: 12, padding: "13px 0", borderBottom: `1px solid ${C.border}`, cursor: "pointer", alignItems: "center" }}>
            <div style={{ width: 50, height: 50, borderRadius: 15, background: `linear-gradient(135deg,${C.greenLight},${C.blueLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0, border: `1px solid ${C.border}` }}>{m.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: m.unread ? 800 : 600, color: C.slate }}>{m.name}</span>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "#94A3B8" }}>{m.t}</span>
              </div>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 12, color: m.unread ? C.gray : "#94A3B8", fontWeight: m.unread ? 600 : 400 }}>{m.msg}</p>
            </div>
            {m.unread > 0 && <div style={{ width: 20, height: 20, borderRadius: 10, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 10, color: "#fff", fontWeight: 800 }}>{m.unread}</span></div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// FAVORITES SCREEN
function Favorites({ onOpen }) {
  const [favs, setFavs] = useState([1, 3, 6]);
  const favList = LISTINGS.filter(l => favs.includes(l.id));
  const toggle = id => setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 22px" }}>
        <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 20, fontWeight: 900 }}>Mes Favoris ❤️</h2>
        <p style={{ margin: "4px 0 0", fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12 }}>{favList.length} annonce{favList.length > 1 ? "s" : ""} sauvegardée{favList.length > 1 ? "s" : ""}</p>
      </div>
      <div style={{ padding: "14px 18px 100px" }}>
        {favList.length === 0 ? (
          <div style={{ textAlign: "center", paddingTop: 60 }}>
            <div style={{ fontSize: 64, marginBottom: 14 }}>💔</div>
            <h3 style={{ fontFamily: "'Nunito', sans-serif", color: C.slate, fontWeight: 900 }}>Aucun favori</h3>
            <p style={{ fontFamily: "'Nunito', sans-serif", color: C.gray }}>Ajoutez des annonces à vos favoris en appuyant sur ❤️</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
            {favList.map(item => <Card key={item.id} item={item} onFav={toggle} favs={favs} onOpen={onOpen} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// PROFILE SCREEN
function Profile({ user, onLogout }) {
  const [tab, setTab] = useState("profile");
  const myListings = LISTINGS.slice(0, 3);

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 80px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div style={{ width: 68, height: 68, borderRadius: 22, background: `linear-gradient(135deg,${C.green},${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 900, color: "#fff", fontFamily: "'Nunito', sans-serif", marginBottom: 10, boxShadow: `0 4px 20px ${C.green}44` }}>
              {(user?.name || "U")[0].toUpperCase()}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 18, fontWeight: 900 }}>{user?.name || "Utilisateur"}</h2>
              <Ico path={ICONS.verified} size={16} color={C.green} />
            </div>
            <p style={{ margin: "3px 0 8px", fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12 }}>{user?.email} · Cotonou</p>
            <div style={{ display: "flex", gap: 7 }}>
              <Tag text="✅ KYC Vérifié" color={C.green} />
              <Tag text="⭐ Plan Pro" color={C.warning} />
            </div>
          </div>
          <button style={{ alignSelf: "flex-start", width: 36, height: 36, borderRadius: 11, border: "none", background: "rgba(255,255,255,0.08)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ico path={ICONS.settings} size={17} color="#fff" />
          </button>
        </div>
      </div>

      {/* Stats card */}
      <div style={{ margin: "-38px 18px 0", background: "#fff", borderRadius: 20, padding: 14, boxShadow: "0 4px 24px rgba(61,190,41,0.1)", display: "flex", border: `1px solid ${C.border}` }}>
        {[{ val: "3", lab: "Annonces", c: C.blue }, { val: "47", lab: "Ventes", c: C.green }, { val: "4.8★", lab: "Note", c: C.warning }].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? `1px solid ${C.border}` : "none" }}>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 22, fontWeight: 900, color: s.c }}>{s.val}</p>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 10, color: "#94A3B8", textTransform: "uppercase", letterSpacing: 0.4 }}>{s.lab}</p>
          </div>
        ))}
      </div>

      {/* Wallet */}
      <div style={{ margin: "14px 18px", borderRadius: 20, background: `linear-gradient(150deg,${C.dark},#0B2E09)`, padding: "16px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ margin: "0 0 3px", fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "#5A8056", textTransform: "uppercase", letterSpacing: 0.5 }}>Wallet CoinBenin</p>
            <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 26, fontWeight: 900 }}>45 250 <span style={{ fontSize: 13, fontWeight: 600 }}>FCFA</span></h3>
          </div>
          <Ico path={ICONS.wallet} size={28} color={C.green} />
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          {["💰 Recharger", "↗️ Retirer"].map(btn => <button key={btn} style={{ flex: 1, padding: "9px 0", borderRadius: 12, border: "none", background: "rgba(255,255,255,0.09)", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: "#fff" }}>{btn}</button>)}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ margin: "0 18px 14px" }}>
        <div style={{ display: "flex", background: "#E8F5E4", borderRadius: 13, padding: 3, gap: 3 }}>
          {[{ id: "profile", lab: "Profil" }, { id: "listings", lab: "Annonces" }, { id: "kyc", lab: "KYC" }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "9px 0", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 11, background: tab === t.id ? "#fff" : "transparent", color: tab === t.id ? C.dark : C.gray, boxShadow: tab === t.id ? "0 2px 8px rgba(0,0,0,0.08)" : "none", transition: "all 0.2s" }}>{t.lab}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 18px 100px" }}>
        {tab === "profile" && (
          <div>
            {[{ icon: ICONS.user, lab: "Nom", val: user?.name || "Utilisateur" }, { icon: ICONS.phone, lab: "Téléphone", val: "+229 97 000 000" }, { icon: ICONS.map, lab: "Ville", val: "Cotonou, Bénin 🇧🇯" }, { icon: ICONS.crown, lab: "Abonnement", val: "Plan Pro ⭐" }].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 13, padding: "13px 0", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: C.greenLight, display: "flex", alignItems: "center", justifyContent: "center" }}><Ico path={item.icon} size={17} color={C.green} /></div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 10, color: "#94A3B8", textTransform: "uppercase", letterSpacing: 0.4 }}>{item.lab}</p>
                  <p style={{ margin: "2px 0 0", fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, color: C.slate }}>{item.val}</p>
                </div>
                <Ico path={ICONS.right} size={14} color="#CBD5E1" />
              </div>
            ))}
            <button onClick={onLogout} style={{ width: "100%", marginTop: 18, padding: "13px 0", borderRadius: 14, border: `1.5px solid #FEE2E2`, background: "#FEF2F2", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 13, color: C.danger, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Ico path={ICONS.logout} size={15} color={C.danger} />Déconnexion
            </button>
          </div>
        )}
        {tab === "listings" && (
          <div>{myListings.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.border}`, alignItems: "center" }}>
              <div style={{ width: 58, height: 58, borderRadius: 14, background: `linear-gradient(135deg,${item.catColor}18,${C.light})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: "0 0 2px", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.slate }}>{item.title}</p>
                <p style={{ margin: "0 0 5px", fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 900, color: C.green }}>{formatPrice(item.price)}</p>
                <div style={{ display: "flex", gap: 6 }}><Tag text={`${item.views} vues`} color={C.blue} small /><Tag text={item.boosted ? "⚡ Boosté" : "Standard"} color={item.boosted ? C.warning : "#94A3B8"} small /></div>
              </div>
            </div>
          ))}</div>
        )}
        {tab === "kyc" && (
          <div>
            <div style={{ textAlign: "center", padding: "22px 0 20px" }}>
              <div style={{ width: 72, height: 72, borderRadius: 22, background: C.greenLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}><Ico path={ICONS.shield} size={32} color={C.green} /></div>
              <h3 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 17, color: C.slate, fontWeight: 900 }}>KYC Validé ✅</h3>
              <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray }}>Votre identité a été vérifiée avec succès</p>
              <Tag text="Compte vérifié · Badge actif" color={C.green} />
            </div>
            <div style={{ background: C.greenLight, borderRadius: 16, padding: 14 }}>
              {["✅ Carte d'identité nationale", "✅ Numéro de téléphone", "✅ Email confirmé", "✅ Adresse vérifiée"].map((item, i) => (
                <p key={i} style={{ margin: i < 3 ? "0 0 10px" : 0, fontFamily: "'Nunito', sans-serif", fontSize: 13, color: "#166534", fontWeight: 600 }}>{item}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MODULE EMPLOI ────────────────────────────────────────
function Emploi({ user, onBack }) {
  const [search, setSearch] = useState("");
  const [filterMetier, setFilterMetier] = useState("");
  const [filterQuartier, setFilterQuartier] = useState("");
  const [selected, setSelected] = useState(null);
  const [showPaiement, setShowPaiement] = useState(false);
  const [showProfil, setShowProfil] = useState(false);
  const [profil, setProfil] = useState({ nom: "", quartier: "", metier: "", experience: "", photo: "" });
  const [paye, setPaye] = useState(false);
  const [emplois, setEmplois] = useState(EMPLOIS);

  const metiers = [...new Set(emplois.map(e => e.metier))];
  const quartiers = [...new Set(emplois.map(e => e.quartier))];

  const filtered = emplois.filter(e => {
    const q = search.toLowerCase();
    const match = !q || e.nom.toLowerCase().includes(q) || e.metier.toLowerCase().includes(q);
    const fm = !filterMetier || e.metier === filterMetier;
    const fq = !filterQuartier || e.quartier === filterQuartier;
    return match && fm && fq;
  });

  const simulerPaiement = () => {
    setTimeout(() => {
      setPaye(true);
      setShowPaiement(false);
      setShowProfil(true);
    }, 1500);
  };

  const soumettreProfile = () => {
    if (!profil.nom || !profil.metier || !profil.quartier) return;
    const nouveau = {
      id: emplois.length + 1,
      nom: profil.nom, photo: "👤",
      metier: profil.metier, quartier: profil.quartier,
      experience: Number(profil.experience) || 0,
      verified: true,
    };
    setEmplois(e => [...e, nouveau]);
    setShowProfil(false);
    setProfil({ nom: "", quartier: "", metier: "", experience: "", photo: "" });
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 11, border: "none", background: "rgba(255,255,255,0.1)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ico path={ICONS.left} size={15} color="#fff" />
          </button>
          <div>
            <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 20, fontWeight: 900 }}>💼 Emploi & Métiers</h2>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12 }}>{filtered.length} professionnel{filtered.length > 1 ? "s" : ""} disponible{filtered.length > 1 ? "s" : ""}</p>
          </div>
        </div>

        {/* Recherche */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", background: "rgba(255,255,255,0.95)", borderRadius: 14, padding: "11px 14px", boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }}>
          <Ico path={ICONS.search} size={16} color="#94A3B8" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un métier ou un nom..."
            style={{ border: "none", outline: "none", flex: 1, fontFamily: "'Nunito', sans-serif", fontSize: 13, background: "transparent", color: C.slate }} />
        </div>
      </div>

      {/* Filtres */}
      <div style={{ padding: "14px 18px 0", display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" }}>
        <select value={filterMetier} onChange={e => setFilterMetier(e.target.value)}
          style={{ padding: "7px 12px", borderRadius: 99, border: `1.5px solid ${C.border}`, background: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, color: filterMetier ? C.green : C.gray, cursor: "pointer", outline: "none" }}>
          <option value="">Tous les métiers</option>
          {metiers.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={filterQuartier} onChange={e => setFilterQuartier(e.target.value)}
          style={{ padding: "7px 12px", borderRadius: 99, border: `1.5px solid ${C.border}`, background: "#fff", fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700, color: filterQuartier ? C.blue : C.gray, cursor: "pointer", outline: "none" }}>
          <option value="">Tous les quartiers</option>
          {quartiers.map(q => <option key={q} value={q}>{q}</option>)}
        </select>
      </div>

      {/* Liste profils */}
      <div style={{ padding: "14px 18px 100px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {filtered.map(e => (
          <div key={e.id} style={{ background: "#fff", borderRadius: 18, overflow: "hidden", border: `1px solid ${C.border}`, boxShadow: "0 2px 12px rgba(61,190,41,0.06)", cursor: "pointer" }} onClick={() => setSelected(e)}>
            <div style={{ background: `linear-gradient(135deg, #14B8A611, #14B8A622)`, height: 80, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>{e.photo}</div>
            <div style={{ padding: "10px 12px 13px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 800, color: C.slate }}>{e.nom}</span>
                {e.verified && <Ico path={ICONS.verified} size={12} color={C.blue} />}
              </div>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: "#14B8A6" }}>{e.metier}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5 }}>
                <Ico path={ICONS.map} size={10} color="#94A3B8" />
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 10, color: "#94A3B8" }}>{e.quartier}</span>
              </div>
              <button onClick={e2 => { e2.stopPropagation(); setSelected(e); }} style={{ marginTop: 8, width: "100%", padding: "6px 0", borderRadius: 9, border: `1.5px solid #14B8A6`, background: "#14B8A611", color: "#14B8A6", fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 800, cursor: "pointer" }}>
                Détails
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bouton S'inscrire */}
      {user && !paye && (
        <div style={{ position: "sticky", bottom: 70, padding: "0 18px 10px" }}>
          <Btn full variant="secondary" size="md" onClick={() => setShowPaiement(true)}>
            💼 Créer mon profil professionnel — 500 FCFA
          </Btn>
        </div>
      )}

      {/* Modal détail profil */}
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setSelected(null)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "24px 20px 40px" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, color: C.slate }}>Profil professionnel</h3>
              <button onClick={() => setSelected(null)} style={{ border: "none", background: "none", cursor: "pointer" }}><Ico path={ICONS.close} size={20} color="#94A3B8" /></button>
            </div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 72, marginBottom: 10 }}>{selected.photo}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 900, color: C.slate }}>{selected.nom}</h2>
                {selected.verified && <Ico path={ICONS.verified} size={18} color={C.blue} />}
              </div>
            </div>
            {[
              { label: "Métier", value: selected.metier, color: "#14B8A6" },
              { label: "Quartier", value: selected.quartier, color: C.blue },
              { label: "Expérience", value: `${selected.experience} ans`, color: C.green },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray }}>{item.label}</span>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 800, color: item.color }}>{item.value}</span>
              </div>
            ))}
            <Btn full variant="secondary" size="md" style={{ marginTop: 20 }}>
              📞 Contacter
            </Btn>
          </div>
        </div>
      )}

      {/* Modal paiement 500 FCFA */}
      {showPaiement && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setShowPaiement(false)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "24px 20px 40px" }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>💼</div>
              <h3 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 18, fontWeight: 900, color: C.slate }}>Inscription Emploi</h3>
              <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray, lineHeight: 1.6 }}>Payez 500 FCFA pour créer votre profil professionnel vérifié et être visible par tous.</p>
            </div>
            <div style={{ background: C.greenLight, borderRadius: 14, padding: 14, marginBottom: 20 }}>
              {["✅ Profil vérifié et visible H24", "✅ Badge de confiance", "✅ Recherche par métier/quartier", "✅ Contacté directement par les clients"].map((f, i) => (
                <p key={i} style={{ margin: i < 3 ? "0 0 8px" : 0, fontFamily: "'Nunito', sans-serif", fontSize: 12, color: C.greenDark, fontWeight: 600 }}>{f}</p>
              ))}
            </div>
            <div style={{ background: "#FFFBEB", borderRadius: 14, padding: "12px 14px", marginBottom: 20, textAlign: "center", border: "1px solid #FDE68A" }}>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 24, fontWeight: 900, color: "#92400E" }}>500 FCFA</p>
              <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 11, color: "#B45309" }}>Paiement unique</p>
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              {["📱 MTN MoMo", "💛 Moov Money"].map(m => (
                <button key={m} onClick={simulerPaiement} style={{ flex: 1, padding: "12px 0", borderRadius: 12, border: `1.5px solid ${C.border}`, background: "#fff", cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray }}>
                  {m}
                </button>
              ))}
            </div>
            <Btn full variant="primary" size="md" onClick={simulerPaiement}>💳 Payer via CinetPay</Btn>
          </div>
        </div>
      )}

      {/* Modal remplir profil après paiement */}
      {showProfil && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setShowProfil(false)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "24px 20px 40px", maxHeight: "85vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>✅</div>
              <h3 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, color: C.slate }}>Paiement confirmé!</h3>
              <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray }}>Complétez votre profil professionnel</p>
            </div>
            <Input label="Nom complet *" placeholder="Ex: Kofi Adeola" value={profil.nom} onChange={e => setProfil(p => ({ ...p, nom: e.target.value }))} />
            <Input label="Métier *" placeholder="Ex: Plombier, Électricien..." value={profil.metier} onChange={e => setProfil(p => ({ ...p, metier: e.target.value }))} />
            <Input label="Quartier *" placeholder="Ex: Akpakpa, Cadjehoun..." value={profil.quartier} onChange={e => setProfil(p => ({ ...p, quartier: e.target.value }))} />
            <Input label="Années d'expérience" type="number" placeholder="Ex: 5" value={profil.experience} onChange={e => setProfil(p => ({ ...p, experience: e.target.value }))} />
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Photo de profil</label>
              <div style={{ width: "100%", height: 90, borderRadius: 14, border: `2px dashed ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", background: "#FAFFFE" }}>
                <Ico path={ICONS.camera} size={20} color="#94A3B8" />
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: "#94A3B8" }}>Choisir une photo</span>
              </div>
            </div>
            <Btn full variant="secondary" size="lg" onClick={soumettreProfile} disabled={!profil.nom || !profil.metier || !profil.quartier}>
              ✅ Publier mon profil
            </Btn>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MODULE ÉLEVAGE ───────────────────────────────────────
const ELEVAGE_DATA = [
  { id: 1, titre: "Vente poulets de chair 45 jours", prix: 3500, unite: "par tête", quartier: "Abomey-Calavi", vendeur: "Ferme Togbé", photo: "🐔", verified: true, stock: 200 },
  { id: 2, titre: "Cabris de race locale", prix: 25000, unite: "par tête", quartier: "Bohicon", vendeur: "Élevage Dossou", photo: "🐐", verified: true, stock: 15 },
  { id: 3, titre: "Lait frais de vache", prix: 500, unite: "par litre", quartier: "Parakou", vendeur: "Ranch du Nord", photo: "🥛", verified: false, stock: 0 },
  { id: 4, titre: "Porcs charcutiers 80kg", prix: 120000, unite: "par tête", quartier: "Porto-Novo", vendeur: "Porcherie Bénin", photo: "🐷", verified: true, stock: 8 },
  { id: 5, titre: "Œufs frais de ferme", prix: 150, unite: "par œuf", quartier: "Cotonou", vendeur: "Ferme Avicole Sud", photo: "🥚", verified: true, stock: 500 },
];

function Elevage({ onBack }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 11, border: "none", background: "rgba(255,255,255,0.1)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ico path={ICONS.left} size={15} color="#fff" />
          </button>
          <div>
            <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 20, fontWeight: 900 }}>🐄 Élevage</h2>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12 }}>{ELEVAGE_DATA.length} annonces disponibles</p>
          </div>
        </div>
      </div>
      <div style={{ padding: "16px 18px 100px", display: "flex", flexDirection: "column", gap: 12 }}>
        {ELEVAGE_DATA.map(item => (
          <div key={item.id} onClick={() => setSelected(item)} style={{ background: "#fff", borderRadius: 18, padding: "14px", border: `1px solid ${C.border}`, cursor: "pointer", display: "flex", gap: 14, alignItems: "center", boxShadow: "0 2px 10px rgba(61,190,41,0.05)" }}>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: "#92400E11", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, flexShrink: 0 }}>{item.photo}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 800, color: C.slate }}>{item.titre}</p>
                {item.verified && <Ico path={ICONS.verified} size={12} color={C.blue} />}
              </div>
              <p style={{ margin: "0 0 5px", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 900, color: "#92400E" }}>{item.prix.toLocaleString()} FCFA <span style={{ fontSize: 11, fontWeight: 600, color: C.gray }}>{item.unite}</span></p>
              <div style={{ display: "flex", gap: 6 }}>
                <Tag text={item.quartier} color={C.blue} small />
                <Tag text={item.stock > 0 ? `Stock: ${item.stock}` : "Rupture"} color={item.stock > 0 ? C.green : C.danger} small />
              </div>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setSelected(null)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "24px 20px 40px" }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 72 }}>{selected.photo}</div>
              <h3 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, color: C.slate, margin: "10px 0 4px" }}>{selected.titre}</h3>
              <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 22, fontWeight: 900, color: "#92400E", margin: 0 }}>{selected.prix.toLocaleString()} FCFA <span style={{ fontSize: 13, color: C.gray }}>{selected.unite}</span></p>
            </div>
            {[
              { l: "Vendeur", v: selected.vendeur },
              { l: "Quartier", v: selected.quartier },
              { l: "Stock disponible", v: selected.stock > 0 ? `${selected.stock} unités` : "Rupture de stock" },
            ].map(r => (
              <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray }}>{r.l}</span>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, color: C.slate }}>{r.v}</span>
              </div>
            ))}
            <Btn full variant="primary" size="md" style={{ marginTop: 20 }}>📞 Contacter le vendeur</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MODULE AGRICULTURE ───────────────────────────────────
const AGRI_DATA = [
  { id: 1, titre: "Sacs de maïs blanc 50kg", prix: 18000, quartier: "Bohicon", vendeur: "Rosine B.", photo: "🌽", verified: true, stock: 50 },
  { id: 2, titre: "Igname de qualité supérieure", prix: 3000, unite: "tas", quartier: "Parakou", vendeur: "Ferme Bariba", photo: "🍠", verified: true, stock: 30 },
  { id: 3, titre: "Tomates fraîches du jardin", prix: 500, unite: "kg", quartier: "Natitingou", vendeur: "Jardin Atacora", photo: "🍅", verified: false, stock: 100 },
  { id: 4, titre: "Huile de palme rouge locale", prix: 1500, unite: "litre", quartier: "Abomey", vendeur: "Coopérative Femmes", photo: "🫙", verified: true, stock: 200 },
  { id: 5, titre: "Haricot blanc 25kg", prix: 12500, quartier: "Kandi", vendeur: "Producteur Alibori", photo: "🫘", verified: true, stock: 80 },
];

function Agriculture({ onBack }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ flex: 1, overflowY: "auto", background: C.light }}>
      <div style={{ background: `linear-gradient(150deg, ${C.dark}, #0B2E09)`, padding: "48px 18px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 11, border: "none", background: "rgba(255,255,255,0.1)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Ico path={ICONS.left} size={15} color="#fff" />
          </button>
          <div>
            <h2 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#fff", fontSize: 20, fontWeight: 900 }}>🌾 Agriculture</h2>
            <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", color: "#5A8056", fontSize: 12 }}>{AGRI_DATA.length} produits disponibles</p>
          </div>
        </div>
      </div>
      <div style={{ padding: "16px 18px 100px", display: "flex", flexDirection: "column", gap: 12 }}>
        {AGRI_DATA.map(item => (
          <div key={item.id} onClick={() => setSelected(item)} style={{ background: "#fff", borderRadius: 18, padding: 14, border: `1px solid ${C.border}`, cursor: "pointer", display: "flex", gap: 14, alignItems: "center", boxShadow: "0 2px 10px rgba(61,190,41,0.05)" }}>
            <div style={{ width: 68, height: 68, borderRadius: 16, background: `${C.green}11`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, flexShrink: 0 }}>{item.photo}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                <p style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 800, color: C.slate }}>{item.titre}</p>
                {item.verified && <Ico path={ICONS.verified} size={12} color={C.blue} />}
              </div>
              <p style={{ margin: "0 0 5px", fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 900, color: C.green }}>{item.prix.toLocaleString()} FCFA</p>
              <div style={{ display: "flex", gap: 6 }}>
                <Tag text={item.quartier} color={C.blue} small />
                <Tag text={`Stock: ${item.stock}`} color={C.green} small />
              </div>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={() => setSelected(null)}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "24px 20px 40px" }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 72 }}>{selected.photo}</div>
              <h3 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, color: C.slate, margin: "10px 0 4px" }}>{selected.titre}</h3>
              <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 22, fontWeight: 900, color: C.green, margin: 0 }}>{selected.prix.toLocaleString()} FCFA</p>
            </div>
            {[{ l: "Vendeur", v: selected.vendeur }, { l: "Quartier", v: selected.quartier }, { l: "Stock", v: `${selected.stock} unités` }].map(r => (
              <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray }}>{r.l}</span>
                <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, fontWeight: 700, color: C.slate }}>{r.v}</span>
              </div>
            ))}
            <Btn full variant="primary" size="md" style={{ marginTop: 20 }}>📞 Contacter le vendeur</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PROPOSER UN DOMAINE ──────────────────────────────────
function ProposerDomaine({ onClose }) {
  const [form, setForm] = useState({ nom: "", description: "", raison: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={onClose}>
      <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "40px 20px 50px", textAlign: "center" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: 64, marginBottom: 14 }}>🎉</div>
        <h3 style={{ fontFamily: "'Nunito', sans-serif", fontSize: 20, fontWeight: 900, color: C.slate, margin: "0 0 8px" }}>Proposition envoyée!</h3>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, color: C.gray, lineHeight: 1.6, margin: "0 0 24px" }}>Notre équipe va examiner votre proposition. Si elle est acceptée, le domaine sera ajouté à la plateforme.</p>
        <Btn full variant="primary" onClick={onClose}>Fermer</Btn>
      </div>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 60, display: "flex", alignItems: "flex-end" }} onClick={onClose}>
      <div style={{ background: "#fff", width: "100%", maxWidth: 430, margin: "0 auto", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "24px 20px 40px", maxHeight: "85vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontFamily: "'Nunito', sans-serif", fontSize: 17, fontWeight: 900, color: C.slate }}>➕ Proposer un domaine</h3>
          <button onClick={onClose} style={{ border: "none", background: "none", cursor: "pointer" }}><Ico path={ICONS.close} size={20} color="#94A3B8" /></button>
        </div>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.gray, marginBottom: 18, lineHeight: 1.6 }}>
          Vous ne trouvez pas votre domaine d'activité ? Proposez-le ! Si c'est pertinent, il sera ajouté à la plateforme.
        </p>
        <Input label="Nom du domaine *" placeholder="Ex: Artisanat, Pêche, Restauration..." value={form.nom} onChange={e => set("nom", e.target.value)} />
        <Input label="Description courte *" placeholder="Ex: Vente de produits artisanaux béninois" value={form.description} onChange={e => set("description", e.target.value)} />
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontFamily: "'Nunito', sans-serif", fontSize: 12, fontWeight: 700, color: C.gray, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Pourquoi ce domaine ?</label>
          <textarea value={form.raison} onChange={e => set("raison", e.target.value)} placeholder="Expliquez pourquoi ce domaine est important pour la plateforme..." rows={3}
            style={{ width: "100%", padding: "13px 14px", borderRadius: 12, border: `1.5px solid ${C.border}`, background: "#FAFFFE", fontFamily: "'Nunito', sans-serif", fontSize: 14, color: C.slate, outline: "none", resize: "none", boxSizing: "border-box" }} />
        </div>
        <Btn full variant="primary" size="lg" onClick={() => setSubmitted(true)} disabled={!form.nom || !form.description}>
          📨 Envoyer la proposition
        </Btn>
      </div>
    </div>
  );
}
export default function App() {
  const [splash, setSplash] = useState(true);
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("home");
  const [detail, setDetail] = useState(null);
  const [posting, setPosting] = useState(false);
  const [moduleEmploi, setModuleEmploi] = useState(false);
  const [moduleElevage, setModuleElevage] = useState(false);
  const [moduleAgri, setModuleAgri] = useState(false);
  const [showProposer, setShowProposer] = useState(false);

  const navItems = [
    { id: "home", icon: ICONS.home, label: "Accueil" },
    { id: "fav", icon: ICONS.heart, label: "Favoris" },
    { id: "msg", icon: ICONS.chat, label: "Messages", badge: 3 },
    { id: "profile", icon: ICONS.user, label: "Profil" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; margin: 0; padding: 0; }
        body { background: #1A1A1A; }
        ::-webkit-scrollbar { display: none; }
        input, textarea, button { font-family: 'Nunito', sans-serif; }
        input:focus, textarea:focus { outline: none; border-color: ${C.green} !important; }
      `}</style>
      <div style={{ width: "100%", maxWidth: 430, margin: "0 auto", height: "100vh", display: "flex", flexDirection: "column", background: C.light, position: "relative", overflow: "hidden", boxShadow: "0 0 60px rgba(0,0,0,0.4)" }}>

        {splash && <Splash onDone={() => setSplash(false)} />}

        {!user && !splash && <Auth onLogin={(u) => setUser(u)} />}

        {user && !splash && (
          <>
            {detail ? (
              <Detail item={detail} onBack={() => setDetail(null)} />
            ) : posting ? (
              <Post onBack={() => setPosting(false)} />
            ) : moduleEmploi ? (
              <Emploi user={user} onBack={() => setModuleEmploi(false)} />
            ) : moduleElevage ? (
              <Elevage onBack={() => setModuleElevage(false)} />
            ) : moduleAgri ? (
              <Agriculture onBack={() => setModuleAgri(false)} />
            ) : (
              <>
                {tab === "home" && <Home onOpen={setDetail} onModule={(m) => {
                  if (m === "emp") setModuleEmploi(true);
                  if (m === "elev") setModuleElevage(true);
                  if (m === "agri") setModuleAgri(true);
                }} onProposer={() => setShowProposer(true)} />}
                {tab === "fav" && <Favorites onOpen={setDetail} />}
                {tab === "msg" && <Messages />}
                {tab === "profile" && <Profile user={user} onLogout={() => setUser(null)} />}
              </>
            )}

            {/* Bottom Nav */}
            {!detail && !posting && !moduleEmploi && !moduleElevage && !moduleAgri && (
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: `1px solid ${C.border}`, paddingBottom: 6, zIndex: 50, boxShadow: "0 -6px 24px rgba(61,190,41,0.08)" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {navItems.map((item, i) => {
                    if (i === 2) return (
                      <div key="fab" style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                        <button onClick={() => setPosting(true)} style={{ width: 52, height: 52, borderRadius: 17, border: "none", background: `linear-gradient(135deg,${C.green},${C.greenDark})`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 20px ${C.green}55`, marginTop: -18, transition: "transform 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08) translateY(-2px)"}
                          onMouseLeave={e => e.currentTarget.style.transform = "scale(1) translateY(0)"}
                        >
                          <Ico path={ICONS.plus} size={22} color="#fff" sw={2.5} />
                        </button>
                      </div>
                    );
                    const active = tab === item.id;
                    return (
                      <button key={item.id} onClick={() => setTab(item.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "10px 0 5px", border: "none", background: "none", cursor: "pointer", position: "relative" }}>
                        <div style={{ position: "relative" }}>
                          <Ico path={item.icon} size={21} color={active ? C.green : "#94A3B8"} fill={active ? C.greenLight : "none"} />
                          {item.badge && !active && <span style={{ position: "absolute", top: -4, right: -5, width: 15, height: 15, borderRadius: 8, background: C.danger, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 900, color: "#fff" }}>{item.badge}</span>}
                        </div>
                        <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 9, fontWeight: active ? 900 : 600, color: active ? C.green : "#94A3B8", textTransform: "uppercase", letterSpacing: 0.3 }}>{item.label}</span>
                        {active && <div style={{ position: "absolute", bottom: 0, width: 22, height: 3, borderRadius: 2, background: C.green }} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
          {/* Modal proposer domaine */}
          {showProposer && <ProposerDomaine onClose={() => setShowProposer(false)} />}
        </>
      )}
    </div>
  </>
  );
}

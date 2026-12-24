import { useState } from "react";
import OrderForm from "./OrderForm.jsx";
import { phones, email, address, steps, services, reasons, areas } from "./data.js";

const tel = (p) => "tel:" + p.replaceAll(" ", "");
const nav = [["home", "முகப்பு"], ["about", "எங்களைப் பற்றி"], ["services", "சேவைகள்"], ["why", "ஏன் நாங்கள்"], ["location", "இருப்பிடம்"], ["contact", "தொடர்புக்கு"]];

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav>
        <a className="brand" href="#home" onClick={() => setOpen(false)}>M.P தேங்காய் வியாபாரம் </a>
        <button className="menu" aria-expanded={open} aria-label="மெனு" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        <div className={open ? "links open" : "links"}>
          {nav.map(([id, t]) => <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{t}</a>)}
        </div>
      </nav>

      <header id="home" className="dark hero">
        <img src="/logo.jpg" alt="M.P தேங்காய் வியாபாரம் லோகோ" />
        <div>
          <h1>தரமான தேங்காய்கள்... நம்பிக்கையான விற்பனை!</h1>
          <p>இராமநாதபுரம் மாவட்டம், வண்ணாங்குண்டு புதூரில் இருந்து மொத்தமாகவும் சில்லறையாகவும் தேங்காய் விற்பனை.</p>
          <a className="btn" href={tel(phones[0])}>📞 இப்போதே ஆர்டர் செய்யுங்கள்</a>
          <a className="btn alt" href="#services">எங்கள் சேவைகள்</a>
        </div>
      </header>

      <section id="about">
        <h2>எங்கள் உழைப்பு... உங்கள் நம்பிக்கை!</h2>
        <p>தென்னை விவசாயிகளின் உழைப்பையும் வாடிக்கையாளர்களின் தேவைகளையும் இணைப்பதே எங்கள் வணிகம். தரமான தேங்காய்களை நியாயமான விலையில் வழங்குவது எங்கள் நோக்கம்; தமிழ்நாட்டின் பல மாவட்டங்களில் நம்பகமான நிறுவனமாக வளர்வது எங்கள் தொலைநோக்கு.</p>
        <ol>{steps.map(([t, d]) => <li key={t}><b>{t}</b><br />{d}</li>)}</ol>
      </section>

      <section id="services" className="tint">
        <h2>எங்கள் சேவைகள்</h2>
        <div className="grid">{services.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="why">
        <h2>எங்களை ஏன் தேர்வு செய்ய வேண்டும்?</h2>
        <ul className="grid">{reasons.map((r) => <li key={r}>🌴 {r}</li>)}</ul>
      </section>

      <section id="location" className="tint">
        <h2>எங்கள் ஊரிலிருந்து உங்கள் ஊர் வரை</h2>
        <p>📍 {address}</p>
        <p>விநியோகப் பகுதிகள்: {areas.join(", ")}.</p>
        <a className="btn" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Vannankundu+Ramanathapuram+623523">வரைபடத்தில் பார்க்க</a>
      </section>

      <section id="contact" className="dark contact">
        <div>
          <h2>தொடர்புக்கு</h2>
          {phones.map((p) => <p key={p}>📞 <a href={tel(p)}>{p}</a></p>)}
          <p>📧 <a href={"mailto:" + email}>{email}</a></p>
          <p>📍 {address}</p>
        </div>
        <OrderForm />
      </section>

      <footer>M.P தேங்காய் வியாபாரம் – தரத்தில் கவனம், வணிகத்தில் நேர்மை.</footer>
    </>
  );
}

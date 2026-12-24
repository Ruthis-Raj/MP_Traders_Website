import { useState } from "react";

const fields = [["name", "பெயர்", "text"], ["phone", "தொலைபேசி எண் (10 இலக்கம்)", "tel"], ["quantity", "தேங்காய் எண்ணிக்கை", "number"], ["place", "ஊர்", "text"]];

export default function OrderForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    try {
      const res = await fetch("/api/orders/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("ஆர்டர் கோரிக்கை பெறப்பட்டது. விரைவில் அழைக்கிறோம்.");
    } catch {
      setStatus("அனுப்ப முடியவில்லை. விவரங்களைச் சரிபார்க்கவும் அல்லது எங்களை அழைக்கவும்.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit}>
      {fields.map(([id, label, type]) => (
        <label key={id}>{label}<input name={id} type={type} min={type === "number" ? 1 : undefined} required /></label>
      ))}
      <button className="btn" disabled={busy}>{busy ? "அனுப்புகிறது…" : "ஆர்டர் அனுப்பு"}</button>
      <p role="status">{status}</p>
    </form>
  );
}

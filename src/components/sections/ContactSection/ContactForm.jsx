import { useState } from "react";
import Button from "../../common/Button.jsx";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    alert("Message sent (demo).");
    setName("");
    setEmail("");
    setMsg("");
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <h3 style={{ marginTop: 0 }}>Make An Appointment</h3>
      <div className="formGrid">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your Name" required />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Your Email" type="email" required />
      </div>
      <textarea value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Your Message" rows="5" required />
      <div style={{ marginTop: 12 }}>
        <Button variant="primary" type="submit">Send Message</Button>
      </div>
    </form>
  );
}

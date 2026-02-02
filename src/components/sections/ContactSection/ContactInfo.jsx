export default function ContactInfo() {
  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Get In Touch</h3>
      <p style={{ color: "var(--muted)" }}>
        Call or email us for questions. Or send a message using the form.
      </p>
      <div className="contactRow">
        <div>
          <div className="badge">Mobile</div>
          <div style={{ marginTop: 8, fontWeight: 800 }}>+90 555 555 55 55</div>
        </div>
        <div>
          <div className="badge">Email</div>
          <div style={{ marginTop: 8, fontWeight: 800 }}>hello@sportcenter.com</div>
        </div>
      </div>
    </div>
  );
}

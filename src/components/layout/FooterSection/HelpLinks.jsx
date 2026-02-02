const links = ["Support", "Terms", "Privacy", "Career"];

export default function HelpLinks() {
  return (
    <div>
      <h4>Helpful Links</h4>
      <ul>
        {links.map((t) => (
          <li key={t}><a href="#home">{t}</a></li>
        ))}
      </ul>
    </div>
  );
}

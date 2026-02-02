const links = ["About", "Classes", "Blog", "Contact"];

export default function FooterLinks() {
  return (
    <div>
      <h4>Information</h4>
      <ul>
        {links.map((t) => (
          <li key={t}><a href="#home">{t}</a></li>
        ))}
      </ul>
    </div>
  );
}

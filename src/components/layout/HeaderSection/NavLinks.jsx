const links = [
  { href: "#home", label: "Home" },
  { href: "#classes", label: "Classes" },
  { href: "#trainer", label: "Trainer" },
  { href: "#review", label: "Review" },
  { href: "#contact", label: "Contact" },
];

export default function NavLinks({ onClick }) {
  return (
    <nav className="nav">
      {links.map((l) => (
        <a key={l.href} href={l.href} onClick={onClick}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}

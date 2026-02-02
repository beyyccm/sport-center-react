import { useState } from "react";
import Container from "../../common/Container.jsx";
import { useScrolled } from "../../common/useScrolled.js";
import Logo from "./Logo.jsx";
import NavLinks from "./NavLinks.jsx";
import JoinButton from "./JoinButton.jsx";

export default function HeaderSection() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className={`topbar ${scrolled ? "scrolled" : ""}`}>
      <Container className="topbarInner">
        <Logo />

        <div className={`navWrap ${open ? "open" : ""}`}>
          <NavLinks onClick={close} />
        </div>

        <div className="rightArea">
          <JoinButton />
          <button
            className="burger"
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </Container>
    </header>
  );
}

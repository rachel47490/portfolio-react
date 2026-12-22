import { useState } from "react";

function Header({ title }) {
  const [active, setActive] = useState("Home");
  const links = ["Home", "Projects", "Contact"];

  return (
    <header>
      <h1>{title}</h1>
      <nav>
        {links.map((link) => (
          <a
            key={link}
            href={"#" + link.toLowerCase()}
            className={active === link ? "active" : ""}
            onClick={() => setActive(link)}
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
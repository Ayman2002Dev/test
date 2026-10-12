import React from "react";
import { Link } from "react-router";

function Header() {
  return (
    <header className="header">
      <nav>
        <li>
          <Link to="\">Home</Link>
        </li>
        <li>
          <Link to="\projects">projects</Link>
        </li>
        <li>
          <Link to="\about">About</Link>
        </li>
        <li>
          <Link to="\contact">Contact</Link>
        </li>
      </nav>
    </header>
  );
}

export default Header;

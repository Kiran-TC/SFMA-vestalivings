import { useState } from "react";
import { FiSearch, FiUser, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="nav-left">
          <img src={logo} className="logo" />

          <nav className="nav-links">
            <a href="#">Home</a>
            <a href="#Product">Catalog</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        <div className="nav-right">
          <FiSearch className="icon" />
          <FiUser className="icon desktop" />
          <FiShoppingCart className="icon desktop" />
          <FiMenu className="hamburger" onClick={() => setOpen(true)} />
        </div>
      </header>

      {open && (
        <div className="mobile-menu">
          <FiX className="close" onClick={() => setOpen(false)} />
          <a>Home</a>
          <a>Catalog</a>
          <a>Contact</a>
        </div>
      )}
    </>
  );
}

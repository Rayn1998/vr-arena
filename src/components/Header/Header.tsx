import { useState, useEffect } from "react";

import logo from "../../assets/images/logo.png";
import burgerBar from "../../assets/images/burger-bar.png";
import { socialsIcons } from "../../constants";
import xIcon from "../../assets/images/close.png";

const Header = () => {
  const [isOpen, setOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    document.body.style.overflowX = "hidden";

    return () => {
      document.body.style.overflow = "";
      document.body.style.overflowX = "";
    };
  }, [isOpen]);
  return (
    <div className="header">
      <img className="header-logo" src={logo} />
      <section className="header-title-block">
        <div className="header-title-text">
          <h1 className="header-title">
            <span>VR</span>-ARENA
          </h1>
          <h2>Керчь</h2>
        </div>
      </section>
      <img
        className={`close-icon ${isOpen ? "active" : ""}`}
        src={xIcon}
        alt="close icon"
        onClick={() => setOpen(false)}
      />
      <img
        className="header-burger-bar"
        src={burgerBar}
        alt="burger-menu-button"
        onClick={() => setOpen(true)}
      />
      <ul className={`header-menu ${isOpen ? "active" : ""}`}>
        <li className="header-menu-item">Об арене</li>
        <li className="header-menu-item">Карты</li>
        <li className="header-menu-item">Цены</li>
        <li className="header-menu-item">Галерея</li>
        <li className="header-menu-item">Контакты</li>
      </ul>
      <div className="header-contacts">
        {socialsIcons.map((icon, i) => {
          return (
            <div
              className="header-icon"
              key={i}
              onClick={() => window.open(icon.link)}
            >
              <img
                className="header-icon-img"
                src={icon.icon}
                alt="socials-icon"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Header;

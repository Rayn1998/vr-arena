import logo from "../../assets/images/logo.png";
import { socialsIcons } from "../../constants";

const Header = () => {
  return (
    <div className="header">
      <section className="header-title-block">
        <img className="header-logo" src={logo} />
        <div className="header-title-text">
          <h1 className="header-title">
            <span>VR</span>-ARENA
          </h1>
          <h2>Керчь</h2>
        </div>
      </section>
      <ul className="header-menu">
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

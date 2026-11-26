import logo from "../../assets/images/logo.png";

const Header = () => {
  return (
    <div className="header">
      <img className="header-logo" src={logo} />
      <section className="header-title-block">
        <h1 className="header-title">VR-ARENA</h1>
        <h2>Керчь</h2>
      </section>
      <ul className="header-menu">
        <li className="header-menu-item">Об арене</li>
        <li className="header-menu-item">Карты</li>
        <li className="header-menu-item">Цены</li>
        <li className="header-menu-item">Галерея</li>
        <li className="header-menu-item">Контакты</li>
      </ul>
      <div className="header-contacts">
        <p>vk</p>
        <p>tg</p>
        <p>inst</p>
      </div>
    </div>
  );
};

export default Header;

import hero from "../../assets/images/neon_girl_detail.png";

import SectionTitle from "../SectionTitle/SectionTitle";

const HeroBlock = () => {
  return (
    <div className="heroblock">
      <section className="heroblock-textsection">
        <h1 className="heroblock-vrarena">
          <span>VR</span>-ARENA
        </h1>
        <p className="heroblock-city">Керчь</p>
        <SectionTitle size="large" className="heroblock-description">
          Командные VR-сражения в реальном пространстве
        </SectionTitle>
        <div className="heroblock-buttons">
          <div className="heroblock-button-wrapper">
            <button className="heroblock-button">
              <span className="heroblock-order-button-text">
                Забронировать игру
              </span>
            </button>
          </div>
          <div className="heroblock-button-wrapper">
            <button className="heroblock-video-button">
              <span>Смотреть видео</span>
            </button>
          </div>
        </div>
      </section>
      <section className="heroblock-image">
        <img className="heroblock-image-img" src={hero} />
      </section>
    </div>
  );
};

export default HeroBlock;

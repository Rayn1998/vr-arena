import hero from "../../assets/images/neon_girl_detail.png";

import SectionTitle from "../SectionTitle/SectionTitle";
import ButtonAnim from "../ButtonAnim/ButtonAnim";

const HeroBlock = () => {
  return (
    <div className="heroblock">
      <section className="heroblock-textsection">
        <h1 className="heroblock-title">
          <span className="heroblock-title-red">VR</span>-ARENA
        </h1>
        <p className="heroblock-city">Керчь</p>
        <SectionTitle size="large" className="heroblock-description">
          Командные VR-сражения в реальном пространстве
        </SectionTitle>
        <div className="heroblock-buttons">
          <ButtonAnim fontSize={20} text="Забронировать игру" animation />
          <ButtonAnim fontSize={20} text="Смотреть видео" />
        </div>
      </section>
      <section className="heroblock-image">
        <img className="heroblock-image-img" src={hero} />
      </section>
    </div>
  );
};

export default HeroBlock;

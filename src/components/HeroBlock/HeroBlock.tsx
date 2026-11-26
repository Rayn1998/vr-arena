import hero from "../../assets/images/neon_girl3.png";

const HeroBlock = () => {
  return (
    <div className="heroblock">
      <section className="heroblcok-textsection">
        <p>VR-ARENA</p>
        <p>Керчь</p>
        <p>Командные VR-сражения в реальном пространстве</p>
        <div className="heroblock-buttons">
          <button>Забронировать игру</button>
          <button>Смотреть видео</button>
        </div>
      </section>
      <section className="heroblock-image">
        <img src={hero} style={{ width: "30rem", height: "30rem" }} />
      </section>
    </div>
  );
};

export default HeroBlock;

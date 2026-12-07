interface IButtonAnim {
  text: string;
  fontSize: number;
  animation?: boolean;
  filled?: boolean;
  reflection?: boolean;
}

const ButtonAnim = ({
  text,
  fontSize = 10,
  animation = false,
  reflection = false,
}: IButtonAnim) => {
  return (
    <div className="button-wrapper">
      <button className={`${animation ? "animation" : "fill"} button`}>
        {reflection && <div className="reflection"></div>}
        <span className="button-text" style={{ fontSize: `${fontSize}px` }}>
          {text}
        </span>
      </button>
    </div>
  );
};

export default ButtonAnim;

import { useState } from "react";

const GameSignUpBlock = () => {
  const [isCheckClicked, setIsCheckClicker] = useState<boolean>(false);
  return (
    <div className="gamesignupblock">
      <p className="gamesignupblock-description">
        Оставьте заявку - мы свяжемся с вами и подберём удобное время
      </p>
      <div className="gamesignupblock-inputs">
        <input className="gamesignupblock-input-name" placeholder="Ваше имя" />
        <input
          className="gamesignupblock-input-phone"
          placeholder="+7 (978) 000-00-00"
        />
        <button className="gamesignupblock-input-confirm">
          Отправить заявку
        </button>
      </div>
      <div
        className="gamesignupblock-personal-data"
        onClick={() => setIsCheckClicker(!isCheckClicked)}
      >
        <div className="gamesignupblock-personal-check">
          {isCheckClicked ? "☑️" : ""}
        </div>
        <p className="gamesignupblock-personal-text">
          Согласен с обработкой персональных данных
        </p>
      </div>
    </div>
  );
};

export default GameSignUpBlock;

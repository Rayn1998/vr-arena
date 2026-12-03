import { useState } from "react";

import giftIcon from "../../assets/images/gift.png";

const HolidaysCard = () => {
  const [buttonClicked, setButtonClicked] = useState<boolean>(false);
  return (
    <div className="holidaysCard">
      <div className="holidaysCard-title-block">
        <img
          className="holidaysCard-title-image"
          src={giftIcon}
          alt="gift image"
        />
        <div className="holidaysCard-title-text-wrapper">
          <p className="holidaysCard-title-text">Праздники</p>
          <p className="holidaysCard-title-text">и мероприятия</p>
        </div>
      </div>
      <p className="holidaysCard-description">
        Дни рождения, корпоративы, встречи с друзьями
      </p>
      <button
        className="holidaysCard-more-button"
        onMouseEnter={() => setButtonClicked(true)}
        onMouseLeave={() => setButtonClicked(false)}
      >
        Подробнее{" "}
        <span
          style={{
            transition: "transform 0.3s ease",
            display: "inline-block",
            transform: buttonClicked ? "translateX(3rem)" : "translateX(0)",
          }}
        >
          →
        </span>
      </button>
    </div>
  );
};

export default HolidaysCard;

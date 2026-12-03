import { useState } from "react";

import Divider from "../Divider/Divider";
import Block from "../Block/Block";

import { contactsIcons } from "../../constants";
import { socialsIcons } from "../../constants";

const ContactBlock = () => {
  const [isCheckClicked, setIsCheckClicker] = useState<boolean>(false);
  return (
    <div className="contact-block">
      <Block title="Записаться на игру">
        <div className="contact-block-left">
          <p className="contact-block-left-description">
            Оставьте заявку - мы свяжемся с вами и подберём удобное время
          </p>
          <div className="contact-block-left-inputs">
            <input
              className="contact-block-left-input-name"
              placeholder="Ваше имя"
            />
            <input
              className="contact-block-left-input-phone"
              placeholder="+7 (978) 000-00-00"
            />
            <button className="contact-block-left-input-confirm">
              Отправить заявку
            </button>
          </div>
          <div className="contact-block-left-personal-data">
            <div
              className="contact-block-left-personal-check"
              onClick={() => setIsCheckClicker(!isCheckClicked)}
            >
              {isCheckClicked ? "☑️" : ""}
            </div>
            <p className="contact-block-left-personal-text">
              Согласен с обработкой персональных данных
            </p>
          </div>
        </div>
      </Block>
      <Divider />
      <Block title="Контакты">
        <div className="contact-block-right">
          <div className="contact-block-right-list">
            {contactsIcons.map((icon, i) => {
              return (
                <div className="contact-block-right-contact-wrapper">
                  <img
                    className="contact-block-right-contact-icon"
                    src={icon.icon}
                    alt={icon.text}
                  />
                  <p
                    className="contact-block-right-contact-text"
                    style={{
                      fontSize: i === 0 ? "3rem" : "2rem",
                      fontWeight: i === 0 ? "bold" : "normal",
                    }}
                  >
                    {icon.text}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="contact-block-right-socials">
            {socialsIcons.map((icon, i) => {
              return (
                <div
                  className="contact-block-right-socials-icon"
                  onClick={() => window.open(icon.link)}
                  key={i}
                >
                  <img
                    className="contact-block-right-socials-icon-img"
                    src={icon.icon}
                    alt="socials-icon"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Block>
    </div>
  );
};

export default ContactBlock;

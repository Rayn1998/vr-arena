import { contactsIcons } from "../../constants";
import { socialsIcons } from "../../constants";

const ContactBlock = () => {
  return (
    <div className="contact-block">
      <div className="contact-block-list">
        {contactsIcons.map((icon, i) => {
          return (
            <div className="contact-block-contact-wrapper">
              <img
                className="contact-block-contact-icon"
                src={icon.icon}
                alt={icon.text}
              />
              <p
                className="contact-block-contact-text"
                style={{
                  fontWeight: i === 0 ? "bold" : "normal",
                }}
              >
                {icon.text}
              </p>
            </div>
          );
        })}
      </div>
      <div className="contact-block-socials">
        {socialsIcons.map((icon, i) => {
          return (
            <div
              className="contact-block-socials-icon"
              onClick={() => window.open(icon.link)}
              key={i}
            >
              <img
                className="contact-block-socials-icon-img"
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

export default ContactBlock;

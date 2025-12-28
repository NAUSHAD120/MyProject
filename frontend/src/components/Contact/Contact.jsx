import React from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import call_icon from "../../assets/call_icon.svg";
import location_icon from "../../assets/location_icon.svg";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "64a3bcda-3e01-4e65-ac00-1d4fe17b4ed2");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get In touch</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I’d love to connect with you! Have a project in mind or want to
            build something amazing together? Let’s chat and make it happen.
          </p>
          <div className="contact-details">
            <img src={mail_icon} alt="" />
            <p>nh6278107@gmail.com</p>
          </div>
          <div className="contact-details">
            <img src={call_icon} alt="" />
            <p>+917037099756</p>
          </div>
          <div className="contact-details">
            <img src={location_icon} alt="" />
            <p>Moradabad, India</p>
          </div>
        </div>
        <form onSubmit={onsubmit} className="contact-right">
          <label htmlFor="">Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" />
          <label htmlFor="">Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" />
          <label htmlFor=""> Write your message here</label>
          <textarea
            name="messaage"
            rows="8"
            placeholder="Enter your message "
          ></textarea>
          <button type="submit" className="contact-submit">
            Submit now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

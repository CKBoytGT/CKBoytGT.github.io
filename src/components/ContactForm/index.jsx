import "./index.css";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import validateEmail from "../../utils/helpers.js";
import ReCAPTCHA from "react-google-recaptcha";

const ContactForm = () => {
  const [data, setData] = useState({
    field_x1u: "",
    field_x2e: "",
    message: "",
  });

  const [sendStatus, setSendStatus] = useState({
    error_color: false,
    message: "",
  });

  const form = useRef();
  const recaptchaRef = useRef();

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    const formFilled = [...Object.values(data)].every(Boolean);

    if (!formFilled) {
      setSendStatus({
        error_color: true,
        message: "All fields are required.",
      });
    } else if (!validateEmail(data.field_x2e)) {
      setSendStatus({
        error_color: true,
        message: "Please enter a valid email address.",
      });
    } else {
      setSendStatus({
        error_color: false,
        message: "Sending",
      });

      try {
        recaptchaRef.current.reset();
        const token = await recaptchaRef.current.executeAsync();
        if (!token) throw new Error("reCAPTCHA returned no token.");

        const result = await emailjs.sendForm(
          "service_gbhel8j",
          "template_6h0cmsc",
          form.current,
          "boMIdbpmZB6qujKMl",
        );

        // console.log(result.text);
        setSendStatus({
          error_color: false,
          message: "Message sent!",
        });
      } catch (error) {
        // console.log(error?.text || error);
        setSendStatus({
          error_color: true,
          message: "Server error: Please email me@ckboyt.com directly.",
        });
      }
    }
  };

  return (
    <div id="contact-form">
      <form ref={form} onSubmit={sendEmail}>
        <label className="form-row">
          Name:
          <input
            value={data.field_x1u}
            type="text"
            name="field_x1u"
            onChange={handleChange}
            autoComplete="name"
            data-1p-ignore
            data-lpignore="true"
            data-bwignore
            data-form-type="other"
          ></input>
        </label>
        <label className="form-row">
          Email:
          <input
            value={data.field_x2e}
            type="text"
            name="field_x2e"
            onChange={handleChange}
            autoComplete="email"
            data-1p-ignore
            data-lpignore="true"
            data-bwignore
            data-form-type="other"
          ></input>
        </label>
        <label className="form-textarea">
          Message:
          <textarea
            value={data.message}
            name="message"
            rows="8"
            onChange={handleChange}
          ></textarea>
        </label>
        <ReCAPTCHA
          ref={recaptchaRef}
          size="invisible"
          sitekey="6LfEy08uAAAAAFDzqJnBqFn0KDwvF2XDq9w7qDDY"
        />
        <div id="send-bar">
          <p style={sendStatus.error_color ? { color: "#ffc0eb" } : {}}>
            {sendStatus.message}
            {sendStatus.message === "Sending" ? (
              <span id="dots">&#x2026;</span>
            ) : (
              ""
            )}
          </p>
          <button type="submit">Send</button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;

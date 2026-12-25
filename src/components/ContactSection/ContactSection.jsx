import React, { useState } from "react";
import "./ContactSection.css";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import emailjs from "emailjs-com";

const recipient = process.env.REACT_APP_CONTACT_EMAIL;

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubmitStatus(null);
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const draft = new URLSearchParams({
    subject: "Portfolio message from " + formData.name,
    body: formData.message + "\n\n" + formData.name + "\n" + formData.email,
  })
    .toString()
    .replace(/\+/g, "%20");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      if (
        !recipient ||
        !process.env.REACT_APP_EMAILJS_SERVICE_ID ||
        !process.env.REACT_APP_EMAILJS_TEMPLATE_ID ||
        !process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      ) {
        setSubmitStatus("unavailable");
        return;
      }
      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: recipient,
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
      );
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus(error?.status === 412 ? "unavailable" : "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="dark-title">CONTACT ME</h2>
      <hr className="title-underline" />
      <p className="contact-subtitle">
        Let's collaborate or just say hi — I'm open to new projects & ideas.
      </p>

      <div className="contact-container1">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="contact-input"
            value={formData.name}
            readOnly={isSubmitting}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="contact-input"
            value={formData.email}
            readOnly={isSubmitting}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            className="contact-textarea"
            value={formData.message}
            readOnly={isSubmitting}
            onChange={handleChange}
            required
          />
          <button type="submit" className="send-button" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          {submitStatus === "success" && (
            <div role="status" className="status-message success">
              Message sent successfully!
            </div>
          )}
          {(submitStatus === "error" || submitStatus === "unavailable") && (
            <div role="alert" className="status-message error">
              {submitStatus === "unavailable"
                ? "The contact form is temporarily unavailable. Your message was not sent."
                : "We could not confirm delivery. Your draft is still here."}{" "}
              <a href={`mailto:${recipient}?${draft}`}>
                Open draft in your email app
              </a>{" "}
              and press Send there.
            </div>
          )}
        </form>

        <div className="contact-info1">
          <div className="info-row">
            <FaEnvelope className="icon" />
            <a href={`mailto:${recipient}`}>{recipient}</a>
          </div>
          <div className="info-row">
            <FaMapMarkerAlt className="icon" />
            <span>Andhra Pradesh, India</span>
          </div>
          <div className="info-row">
            <FaPhoneAlt className="icon" />
            <span>+91-{process.env.REACT_APP_CONTACT_PHONE}</span>
          </div>
        </div>
      </div>

      <div className="social-icons">
        <a
          href="https://www.linkedin.com/in/durga-prasad-pilli-a1056329b/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/Durgaprasad09102003"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.instagram.com/durgaprasad.jp?igsh=cHptYnpwMXA1czNq"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
      </div>
    </section>
  );
};

export default ContactSection;

"use client";

import { useState } from "react";

export default function ContactUsSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [messageLength, setMessageLength] = useState(0);
  const maxMessageLength = 500;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (name === "message") {
      setMessageLength(value.length);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  // Default location - user will update this later
  // To get your embed URL: Go to Google Maps, search for your location, click Share > Embed a map > Copy HTML
  const mapLocation = "36.7538,5.0843"; // Default coordinates (Algiers, Algeria)
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.5!2d5.0843!3d36.7538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzYuNzUzOCw1LjA4NDM!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus`;

  return (
    <section className="contact-section">
      <div className="contact-section__background">
        <div className="contact-section__dots"></div>
        <div className="contact-section__lines"></div>
      </div>

      <div className="contact-section__container">
        <div className="contact-section__header">
          <h2 className="contact-section__title">Contact Us</h2>
          <p className="contact-section__subtitle">We will respond as soon as possible</p>
        </div>

        <div className="contact-section__content">
          <div className="contact-section__form-card">
            <h3 className="contact-section__form-title">Ask your Question</h3>
            
            <form onSubmit={handleSubmit} className="contact-section__form">
              <div className="contact-section__form-group">
                <label htmlFor="name" className="contact-section__label">
                  Name <span className="contact-section__required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter the name"
                  className="contact-section__input"
                  required
                />
              </div>

              <div className="contact-section__form-group">
                <label htmlFor="email" className="contact-section__label">
                  E-mail <span className="contact-section__required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter the email"
                  className="contact-section__input"
                  required
                />
              </div>

              <div className="contact-section__form-group">
                <label htmlFor="phone" className="contact-section__label">
                  Phone Number <span className="contact-section__required">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter the phone number"
                  className="contact-section__input"
                  required
                />
              </div>

              <div className="contact-section__form-group">
                <label htmlFor="message" className="contact-section__label">
                  Message <span className="contact-section__required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Enter your message"
                  className="contact-section__textarea"
                  rows={6}
                  maxLength={maxMessageLength}
                  required
                />
                <div className="contact-section__message-info">
                  <p className="contact-section__hint">
                    Tell us about your project or request
                  </p>
                  <span className="contact-section__counter">
                    {messageLength}/{maxMessageLength}
                  </span>
                </div>
              </div>

              <button type="submit" className="contact-section__submit">
                Submit
              </button>
            </form>
          </div>

          <div className="contact-section__map-card">
            <div className="contact-section__map-header">
              <div className="contact-section__location-info">
                <div className="contact-section__location-title">
                  <div className="contact-section__location-icon"></div>
                  <span>Our Location</span>
                </div>
                <div className="contact-section__location-rating">
                  <div className="contact-section__stars">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill={i < 4 ? "#F18A27" : "none"}
                        stroke="#F18A27"
                        strokeWidth="2"
                      >
                        <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" />
                      </svg>
                    ))}
                  </div>
                  <span className="contact-section__rating-text">4.5 (11 reviews)</span>
                </div>
                <div className="contact-section__map-actions">
                  <a
                    href={`https://www.google.com/maps?q=${mapLocation}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-section__map-link"
                  >
                    Enlarge the map
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${mapLocation}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-section__directions-btn"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Directions
                  </a>
                </div>
              </div>
            </div>
            <div className="contact-section__map-container">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="contact-section__map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


"use client";

import { useState } from "react";

const FEATURE_CARDS = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor"/>
      </svg>
    ),
    title: "Our Location",
    description: "Strategically located to serve you better.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "24/7 Support",
    description: "Always here when you need us most.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
      </svg>
    ),
    title: "Quality First",
    description: "Excellence in every detail we deliver.",
  },
];

const FAQ_ITEMS = [
  {
    question: "What types of photography services do you offer?",
    answer: "We offer a wide range of photography services including wedding photography, portrait sessions, commercial photography, product photography, event coverage, and creative photography. Each service is tailored to meet your specific needs and vision.",
  },
  {
    question: "Can you help with printing my photos?",
    answer: "Yes, we provide professional printing services for all your photographs. We work with high-quality printing partners to ensure your images are printed on premium materials with excellent color accuracy and durability.",
  },
  {
    question: "What are your pricing options?",
    answer: "Our pricing varies depending on the type of project, duration, and specific requirements. We offer packages for different needs and budgets. Please contact us for a custom quote tailored to your project.",
  },
  {
    question: "What is your filmmaking process?",
    answer: "Our filmmaking process begins with a consultation to understand your vision. We then create a detailed plan, storyboard, and timeline. During production, we handle all aspects from filming to post-production, ensuring a seamless experience and high-quality final product.",
  },
  {
    question: "Do you provide web development services?",
    answer: "Yes, we offer comprehensive web development services including custom website design, e-commerce solutions, responsive design, and ongoing maintenance. We create modern, user-friendly websites that reflect your brand identity.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A standard photography session typically takes 1-2 weeks from shoot to delivery. Web development projects can range from 4-12 weeks. We'll provide a detailed timeline during our initial consultation.",
  },
  {
    question: "Can I request a custom quote?",
    answer: "Absolutely! We encourage you to reach out with your project details, and we'll provide a personalized quote that fits your specific needs and budget. Contact us through our contact form or email us directly.",
  },
  {
    question: "Do you have a portfolio I can view?",
    answer: "Yes, you can view our extensive portfolio on our Portfolio page. It showcases our work across photography, videography, web development, and graphic design. We're proud of our diverse range of projects and happy to discuss how we can bring your vision to life.",
  },
];

export default function AboutUsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Map location - Pixel Creative Agency, Batna
  const mapLocation = "35.5553,6.1747"; // Batna, Algeria coordinates
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.5!2d6.1747!3d35.5553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzUuNTU1Myw2LjE3NDc!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus`;

  return (
    <div className="page-shell">
      {/* Our Story Section */}
      <section className="page-section about-story-section">
        <div className="about-section-header">
          <h2 className="about-section-title">
            Our <span className="text-accent">Story</span>
          </h2>
          <div className="about-title-underline"></div>
        </div>
        <div className="about-story-content">
          <p className="about-story-text">
            Welcome to Pixel, your creative partner in photography. Founded in 2018 by a team of enthusiasts, our agency is dedicated to capturing unique moments and telling stories through the lens. We believe that every image should evoke emotion and leave a lasting impression. Whether you&apos;re a business looking to promote your brand, a couple celebrating a special moment, or an artist showcasing their work, we are committed to understanding your needs and transforming your vision into reality. With a personalized approach, we combine technical expertise with a keen sense of aesthetics to create visuals that stand out. Our mission is to provide high-quality images that captivate your audience and strengthen your message. Join us on this adventure, and together, let&apos;s bring your ideas to life.
          </p>
        </div>
        <div className="about-features-grid">
          {FEATURE_CARDS.map((feature, index) => (
            <div key={index} className="about-feature-card">
              <div className="about-feature-icon">{feature.icon}</div>
              <h3 className="about-feature-title">{feature.title}</h3>
              <p className="about-feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visit Our Studio Section */}
      <section className="page-section about-studio-section">
        <div className="about-section-header">
          <h2 className="about-section-title">
            Visit Our <span className="text-accent">Studio</span>
          </h2>
          <div className="about-title-underline"></div>
        </div>
        <p className="about-studio-intro">
          Come and see where the magic happens. Our creative space is designed to inspire innovation and collaboration.
        </p>
        <div className="about-map-container">
          <div className="about-map-wrapper">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="about-map"
            ></iframe>
          </div>
          <p className="about-map-hint">
            Vous pouvez zoomer sur la carte à l&apos;aide de CTRL+Molette de défilement
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="page-section about-faq-section">
        <div className="about-section-header">
          <h2 className="about-section-title">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <div className="about-title-underline"></div>
        </div>
        <p className="about-faq-intro">
          Find answers to commonly asked questions about our services and processes.
        </p>
        <div className="about-faq-list">
          {FAQ_ITEMS.map((faq, index) => (
            <div
              key={index}
              className={`about-faq-item ${openFaq === index ? "open" : ""}`}
            >
              <button
                className="about-faq-question"
                onClick={() => toggleFaq(index)}
                aria-expanded={openFaq === index}
              >
                <div className="about-faq-icon-wrapper">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M9 9H15M9 15H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <span className="about-faq-question-text">{faq.question}</span>
                <svg
                  className="about-faq-arrow"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="about-faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


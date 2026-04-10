import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: '', text: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey || serviceId === 'your_emailjs_service_id_here') {
      // Simulate submission if credentials are not yet set
      setTimeout(() => {
        setStatusMessage({
          type: 'error',
          text: 'Error: EmailJS credentials not configured yet. Form did not send.',
        });
        setIsSubmitting(false);
      }, 1000);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );
      setStatusMessage({
        type: 'success',
        text: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatusMessage({
        type: 'error',
        text: 'Failed to send the message. Please try again later or contact directly via email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="container reveal-on-scroll visible">
      <h2 className="section-title">Get in <span>Touch</span></h2>
      <div className="contact-wrapper">
        <div className="contact-info glass-card">
          <h3>Let's Connect</h3>
          <p>I'm currently seeking new opportunities where I can apply my skills in Data Science and Next-Gen AI.</p>
          
          <div className="info-item">
            <i className="fas fa-phone"></i>
            <span>+91 9964246866</span>
          </div>
          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <span>venuvone8@gmail.com</span>
          </div>
          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>Bangalore, Karnataka</span>
          </div>
          
          <div className="contact-socials">
            <a href="https://github.com/venuvone8" target="_blank" rel="noreferrer"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/in/venuvone8" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
        
        <div className="contact-form-container glass-card">
          <form id="contactForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required placeholder="John Doe" value={formData.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required placeholder="john@example.com" value={formData.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required placeholder="Hello Venu, I'd like to discuss..." value={formData.message} onChange={handleChange}></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <><span>Sending...</span> <i className="fas fa-spinner fa-spin"></i></>
              ) : (
                <><span>Send Message</span> <i className="fas fa-paper-plane"></i></>
              )}
            </button>
            
            {statusMessage.text && (
              <div id="formMessage" className={`form-message ${statusMessage.type}`} style={{ display: 'block' }}>
                {statusMessage.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

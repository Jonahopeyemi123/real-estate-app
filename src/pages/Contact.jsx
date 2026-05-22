import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="contact-page">

      {/* PAGE HEADER */}
      <section className="page-header">
        <h1>Contact Us</h1>
        <p>We are here to help you find your dream home</p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-section">

        {/* LEFT — CONTACT INFO */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Have questions about a property or need help finding the
            right home? Our team is ready to assist you.
          </p>

          <div className="info-cards">
            <div className="info-card">
              <span>📍</span>
              <div>
                <h4>Our Address</h4>
                <p>15 Admiralty Way, Lekki Phase 1,<br />Lagos, Nigeria</p>
              </div>
            </div>

            <div className="info-card">
              <span>📞</span>
              <div>
                <h4>Phone Number</h4>
                <p>+234 801 234 5678</p>
                <p>+234 802 345 6789</p>
              </div>
            </div>

            <div className="info-card">
              <span>📧</span>
              <div>
                <h4>Email Address</h4>
                <p>info@realestate.com</p>
                <p>support@realestate.com</p>
              </div>
            </div>

            <div className="info-card">
              <span>🕐</span>
              <div>
                <h4>Working Hours</h4>
                <p>Monday - Friday: 8am - 6pm</p>
                <p>Saturday: 9am - 4pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div className="contact-form-wrapper">
          <h2>Send Us a Message</h2>
          <p>Fill the form below and we will respond within 24 hours.</p>

          {submitted ? (
            <div className="success-message" style={{marginTop: '24px'}}>
              ✅ Thank you for reaching out! We will get back to you within 24 hours.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{width: '100%', fontSize: '1rem'}}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

      </section>

      {/* GOOGLE MAPS */}
      <section className="map-section">
        <iframe
          title="Our Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7!2d3.4716!3d6.4281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjUnNDEuMiJOIDPCsDI4JzE3LjgiRQ!5e0!3m2!1sen!2sng!4v1234567890"
          width="100%"
          height="400"
          style={{border: 0}}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

    </div>
  );
}

export default Contact;
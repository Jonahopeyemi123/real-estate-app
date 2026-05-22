import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import properties from '../data/properties';

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const found = properties.find((p) => p.id === parseInt(id));
      setProperty(found);
      setLoading(false);
    }, 800);
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading property...</p>
      </div>
    );
  }

  // NOT FOUND STATE
  if (!property) {
    return (
      <div className="not-found-page">
        <h2>😔 Property Not Found</h2>
        <p>The property you are looking for does not exist.</p>
        <Link to="/properties" className="btn-primary">
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      {/* BACK BUTTON */}
      <div className="back-btn">
        <Link to="/properties">← Back to Properties</Link>
      </div>

      {/* PROPERTY DETAILS */}
      <div className="details-container">

        {/* LEFT — IMAGE & INFO */}
        <div className="details-left">
          <div className="details-image">
            <img src={property.image} alt={property.title} />
            <span className={`badge ${property.type === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}>
              {property.type}
            </span>
          </div>

          <div className="details-info">
            <h1>{property.title}</h1>
            <p className="location">📍 {property.location}</p>
            <p className="price">
              ₦{property.price.toLocaleString()}
              {property.type === 'For Rent' ? '/year' : ''}
            </p>

            <div className="details-features">
              <div className="feature-item">
                <span>🛏</span>
                <p>{property.bedrooms} Bedrooms</p>
              </div>
              <div className="feature-item">
                <span>🚿</span>
                <p>{property.bathrooms} Bathrooms</p>
              </div>
              <div className="feature-item">
                <span>📐</span>
                <p>{property.area} m²</p>
              </div>
            </div>

            <div className="details-description">
              <h3>Description</h3>
              <p>{property.description}</p>
            </div>
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div className="details-right">
          <div className="enquiry-form">
            <h3>Enquire About This Property</h3>
            <p>Fill the form below and we will get back to you.</p>

            {submitted ? (
              <div className="success-message">
                ✅ Thank you! Your enquiry has been sent. We will contact you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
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
                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="I am interested in this property..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{width: '100%'}}>
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default PropertyDetails;
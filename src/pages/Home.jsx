import { useState } from 'react';
import { Link } from 'react-router-dom';
import properties from '../data/properties';

const locations = [
  {
    id: 1,
    city: "Lagos",
    properties: 245,
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=600",
  },
  {
    id: 2,
    city: "Abuja",
    properties: 182,
    image: "https://images.unsplash.com/photo-1599413987323-b2b8c0d7d9c8?w=600",
  },
  {
    id: 3,
    city: "Port Harcourt",
    properties: 98,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600",
  },
  {
    id: 4,
    city: "Ibadan",
    properties: 76,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600",
  },
];

const agents = [
  {
    id: 1,
    name: "Emeka Okonkwo",
    role: "Senior Property Agent",
    listings: 45,
    experience: "8 years",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
    phone: "+234 801 111 2222",
  },
  {
    id: 2,
    name: "Amina Bello",
    role: "Luxury Property Specialist",
    listings: 38,
    experience: "6 years",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    phone: "+234 802 222 3333",
  },
  {
    id: 3,
    name: "Chidi Nwosu",
    role: "Residential Property Agent",
    listings: 52,
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    phone: "+234 803 333 4444",
  },
  {
    id: 4,
    name: "Ngozi Adeyemi",
    role: "Commercial Property Agent",
    listings: 29,
    experience: "5 years",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    phone: "+234 804 444 5555",
  },
];

const soldProperties = [
  {
    id: 1,
    title: "3 Bedroom Flat",
    location: "Ikeja, Lagos",
    soldPrice: 75000000,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600",
    soldDate: "March 2025",
  },
  {
    id: 2,
    title: "Executive Villa",
    location: "Maitama, Abuja",
    soldPrice: 380000000,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600",
    soldDate: "February 2025",
  },
  {
    id: 3,
    title: "Luxury Penthouse",
    location: "Victoria Island, Lagos",
    soldPrice: 950000000,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600",
    soldDate: "January 2025",
  },
];

function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Dream Home</h1>
          <p>Discover the best properties for sale and rent across Nigeria</p>
          <div className="hero-buttons">
            <Link to="/properties" className="btn-primary">
              Browse Properties
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <h2>500+</h2>
            <p>Properties Listed</p>
          </div>
          <div className="stat-card">
            <h2>1,200+</h2>
            <p>Happy Clients</p>
          </div>
          <div className="stat-card">
            <h2>15+</h2>
            <p>Cities Covered</p>
          </div>
          <div className="stat-card">
            <h2>10+</h2>
            <p>Years Experience</p>
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES SECTION */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Properties</h2>
          <p>Handpicked properties just for you</p>
        </div>
        <div className="properties-grid">
          {properties.map((property) => (
            <div className="property-card" key={property.id}>
              <div className="card-image">
                <img src={property.image} alt={property.title} />
                <span className={`badge ${property.type === 'For Rent' ? 'badge-rent' : 'badge-sale'}`}>
                  {property.type}
                </span>
              </div>
              <div className="card-body">
                <h3>{property.title}</h3>
                <p className="location">📍 {property.location}</p>
                <p className="price">
                  ₦{property.price.toLocaleString()}
                  {property.type === 'For Rent' ? '/year' : ''}
                </p>
                <div className="card-features">
                  <span>🛏 {property.bedrooms} Beds</span>
                  <span>🚿 {property.bathrooms} Baths</span>
                  <span>📐 {property.area} m²</span>
                </div>
                <Link to={`/properties/${property.id}`} className="btn-view">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all">
          <Link to="/properties" className="btn-primary">
            View All Properties
          </Link>
        </div>
      </section>

    

      {/* WHY CHOOSE US SECTION */}
      <section className="why-us">
        <div className="section-header">
          <h2>Why Choose Us</h2>
          <p>We make finding your dream home easy</p>
        </div>
        <div className="why-grid">
          <div className="why-card">
            <span>🏆</span>
            <h3>Trusted Agency</h3>
            <p>Over 10 years of experience helping families find their perfect home.</p>
          </div>
          <div className="why-card">
            <span>🔑</span>
            <h3>Wide Selection</h3>
            <p>Hundreds of properties available across Nigeria for every budget.</p>
          </div>
          <div className="why-card">
            <span>💬</span>
            <h3>Expert Support</h3>
            <p>Our agents are available 24/7 to guide you through every step.</p>
          </div>
          <div className="why-card">
            <span>✅</span>
            <h3>Verified Listings</h3>
            <p>Every property is verified and inspected before listing.</p>
          </div>
        </div>
      </section>

     

      {/* RECENTLY SOLD SECTION */}
      <section className="sold-section">
        <div className="section-header">
          <h2>Recently Sold Properties</h2>
          <p>See what we have successfully sold for our clients</p>
        </div>
        <div className="sold-grid">
          {soldProperties.map((property) => (
            <div className="sold-card" key={property.id}>
              <div className="sold-image">
                <img src={property.image} alt={property.title} />
                <div className="sold-badge">SOLD</div>
              </div>
              <div className="sold-info">
                <h3>{property.title}</h3>
                <p className="location">📍 {property.location}</p>
                <p className="sold-price">
                  ₦{property.soldPrice.toLocaleString()}
                </p>
                <p className="sold-date">🗓 Sold: {property.soldDate}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p>Real stories from real people who found their dream home</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "RealEstate Nigeria made finding my apartment in Lagos so easy.
              The team was professional and responsive. I found my perfect
              home within two weeks!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">AO</div>
              <div>
                <h4>Adebayo Okafor</h4>
                <p>Bought an Apartment in Ikeja</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "I was relocating from Abuja to Lagos and was worried about
              finding a good place. RealEstate Nigeria connected me with
              the perfect duplex in Lekki. Highly recommended!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">CF</div>
              <div>
                <h4>Chioma Fashola</h4>
                <p>Renting a Duplex in Lekki</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "The property listings are accurate and the agents are very
              helpful. I bought my first home through this platform and
              the experience was smooth from start to finish."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">EM</div>
              <div>
                <h4>Emeka Maduka</h4>
                <p>Bought a Bungalow in Ibadan</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Excellent service! The team helped me find a studio apartment
              close to my workplace in Yaba. The process was fast,
              transparent and stress free."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">TA</div>
              <div>
                <h4>Tolu Adeleke</h4>
                <p>Renting a Studio in Yaba</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Stay Updated on New Listings</h2>
          <p>
            Subscribe to our newsletter and be the first to know when
            new properties are listed in your preferred location.
          </p>
          {subscribed ? (
            <div className="subscribed-message">
              ✅ Thank you for subscribing! We will keep you updated.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}

export default Home;
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>🏠 RealEstate</h2>
          <p>Helping Nigerians find their perfect home since 2015. Trusted by thousands of families across the country.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/properties">Properties</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Property Types</h4>
          <ul>
            <li><Link to="/properties">For Sale</Link></li>
            <li><Link to="/properties">For Rent</Link></li>
            <li><Link to="/properties">Apartments</Link></li>
            <li><Link to="/properties">Duplexes</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Info</h4>
          <p>📍 Leadcity university, ibadan</p>
          <p>📞 +234 801 234 5678</p>
          <p>📧 info@realestate.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 RealEstate Nigeria. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
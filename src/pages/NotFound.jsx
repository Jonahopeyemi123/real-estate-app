import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <h1>404</h1>
        <h2>Oops! Page Not Found</h2>
        <p>
          The page you are looking for does not exist or has been moved.
          Let's get you back on track!
        </p>
        <div className="notfound-buttons">
          <Link to="/" className="btn-primary">
            🏠 Go to Home
          </Link>
          <Link to="/properties" className="btn-secondary-dark">
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
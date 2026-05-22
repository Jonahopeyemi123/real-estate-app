import { useState } from 'react';
import { Link } from 'react-router-dom';
import properties from '../data/properties';

function Properties() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  // Filter and search logic
  const filteredProperties = properties.filter((property) => {
    const matchesFilter =
      filter === 'All' || property.type === filter;

    const matchesSearch =
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="properties-page">

      {/* PAGE HEADER */}
      <section className="page-header">
        <h1>All Properties</h1>
        <p>Find your perfect home from our wide selection</p>
      </section>

      {/* SEARCH AND FILTER BAR */}
      <section className="search-filter">
        <input
          type="text"
          placeholder="🔍 Search by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <div className="filter-buttons">
          <button
            className={filter === 'All' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('All')}
          >
            All
          </button>
          <button
            className={filter === 'For Sale' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('For Sale')}
          >
            For Sale
          </button>
          <button
            className={filter === 'For Rent' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('For Rent')}
          >
            For Rent
          </button>
        </div>
      </section>

      {/* RESULTS COUNT */}
      <div className="results-count">
        <p>{filteredProperties.length} Properties Found</p>
      </div>

      {/* PROPERTIES GRID */}
      {filteredProperties.length > 0 ? (
        <section className="properties-section">
          <div className="properties-grid">
            {filteredProperties.map((property) => (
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
        </section>
      ) : (
        <div className="no-results">
          <p>😔 No properties found. Try a different search.</p>
        </div>
      )}

    </div>
  );
}

export default Properties;
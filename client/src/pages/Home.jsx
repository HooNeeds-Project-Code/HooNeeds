import { Link } from 'react-router-dom';
// TODO: Hero + search bar, category tiles, recent listings grid
import "./Home.css";
import FilterBar from "../components/FilterBar";
import ListingCard from '../components/ListingCard';
import { sampleListings } from '../data/sampleListings.js';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>HooNeeds</h1>
          <p>
            Buy, sell, and discover items around campus.
          </p>

          <FilterBar />
        </div>
      </section>

      <section className="categories">
        <h2>Browse Categories</h2>

        <div className="category-grid">
          <Link className="category-card" to="/listings?category=Textbooks">Textbooks</Link>
          <Link className="category-card" to="/listings?category=Electronics">Electronics</Link>
          <Link className="category-card" to="/listings?category=Furniture">Furniture</Link>
          <Link className="category-card" to="/listings?category=Clothing">Clothing</Link>
          <Link className="category-card" to="/listings?category=Sports">Sports</Link>
          <Link className="category-card" to="/listings?category=Transportation">Transportation</Link>
        </div>
      </section>

      <section className="listings-section">
        <h2>Recent Listings</h2>

        <div className="listing-grid">
          {sampleListings.map((listing) => <ListingCard key={listing.id} {...listing} />)}
        </div>
      </section>
    </div>
  );
}
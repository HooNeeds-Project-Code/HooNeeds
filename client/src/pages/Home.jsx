// TODO: Hero + search bar, category tiles, recent listings grid
import "./Home.css";
import FilterBar from "../components/FilterBar";
import ListingCard from "../components/ListingCard";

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
          <div className="category-card">📚 Textbooks</div>
          <div className="category-card">💻 Electronics</div>
          <div className="category-card">🛏 Furniture</div>
          <div className="category-card">👕 Clothing</div>
          <div className="category-card">🏈 Sports</div>
          <div className="category-card">🚲 Transportation</div>
        </div>
      </section>

      <section className="listings-section">
        <h2>Recent Listings</h2>

        <div className="listing-grid">
          <ListingCard />
          <ListingCard />
          <ListingCard />
          <ListingCard />
        </div>
      </section>
    </div>
  );
}
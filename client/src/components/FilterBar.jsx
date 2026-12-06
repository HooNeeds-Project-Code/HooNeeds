// TODO: Search, category, condition, min/max price, sort
import "./FilterBar.css";

export default function FilterBar() {
  return (
    <div className="filter-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search listings..."
      />

      <select>
        <option>All Categories</option>
        <option>Textbooks</option>
        <option>Electronics</option>
        <option>Furniture</option>
      </select>

      <select>
        <option>Any Condition</option>
        <option>New</option>
        <option>Like New</option>
        <option>Used</option>
      </select>

      <input type="number" placeholder="Min $" />
      <input type="number" placeholder="Max $" />

      <button>Search</button>
    </div>
  );
}

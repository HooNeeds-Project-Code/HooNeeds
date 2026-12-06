// TODO: Search, category, condition, min/max price, sort
import "./FilterBar.css";

export default function FilterBar({ filters }) {
  return (
    <form key={filters?.toString()} method="get" action="/listings" className="filter-bar">
      <input
        type="search"
        name="search"
        aria-label="Search listings by title"
        className="search-input"
        placeholder="Search listings..."
        defaultValue={filters?.get('search') ?? ''}
      />

      <select name="category" aria-label="Category" defaultValue={filters?.get('category') ?? ''}>
        <option value="">All Categories</option>
        <option>Textbooks</option>
        <option>Electronics</option>
        <option>Furniture</option>
        <option>Clothing</option>
        <option>Sports</option>
        <option>Transportation</option>
      </select>

      <select name="condition" aria-label="Condition" defaultValue={filters?.get('condition') ?? ''}>
        <option value="">Any Condition</option>
        <option>New</option>
        <option>Like New</option>
        <option>Used</option>
      </select>

      <input type="number" name="minPrice" min="0" step="0.01" aria-label="Minimum price"
        placeholder="Min $" defaultValue={filters?.get('minPrice') ?? ''} />
      <input type="number" name="maxPrice" min="0" step="0.01" aria-label="Maximum price"
        placeholder="Max $" defaultValue={filters?.get('maxPrice') ?? ''} />

      <button type="submit">Search</button>
    </form>
  );
}

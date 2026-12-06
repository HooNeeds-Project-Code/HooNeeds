// TODO: Shared form used by CreateListing and EditListing
import "./ListingForm.css";
import ImageUploader from "./ImageUploader";

export default function ListingForm({ onSubmit, submitLabel = 'Post Listing' }) {
  return (
    <form className="listing-form" onSubmit={onSubmit}>
      <h2>Create Your Listing</h2>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          required
          aria-label="Title"
          placeholder="What are you selling?"
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          rows="5"
          placeholder="Describe your item..."
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Price ($)</label>
          <input
            type="number"
            placeholder="0"
          />
        </div>

        <div className="form-group">
          <label>Condition</label>

          <select>
            <option>New</option>
            <option>Like New</option>
            <option>Good</option>
            <option>Fair</option>
            <option>Used</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Category</label>

        <select>
          <option>Textbooks</option>
          <option>Electronics</option>
          <option>Furniture</option>
          <option>Clothing</option>
          <option>Sports</option>
          <option>Transportation</option>
        </select>
      </div>

      <div className="form-group">
        <label>Pickup Location</label>

        <input
          type="text"
          placeholder="Ex: Rice Hall, Newcomb Hall, Dorm"
        />
      </div>

      <div className="form-group">
        <label>Photos</label>

        <ImageUploader />
      </div>

      <button
        type="submit"
        className="submit-btn"
      >
        {submitLabel}
      </button>
    </form>
  );
}
// TODO: Photo, price, title, condition; links to /listings/:id
import "./ListingCard.css";

export default function ListingCard({
  id = 1,
  title = "Sample Listing",
  price = 50,
  condition = "Used",
  photo = "https://placehold.co/600x400",
}) {
  return (
    <a
      href={`/listings/${id}`}
      className="listing-link"
    >
      <div className="listing-card">
        <img src={photo} alt={title} />

        <div className="listing-content">
          <p className="price">
            ${price}
          </p>

          <h3>{title}</h3>

          <p className="condition">
            {condition}
          </p>
        </div>
      </div>
    </a>
  );
}
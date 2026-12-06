// TODO: Photo gallery, price, description, condition, seller info, Contact Seller + Report buttons
import { Link, useParams } from 'react-router-dom';
import { sampleListings } from '../data/sampleListings.js';

export default function ListingDetail() {
  const { id } = useParams();
  const listing = sampleListings.find((item) => item.id === id);

  return (
    <section className="page-shell detail-page">
      <Link to="/listings">Back to Browse</Link>
      {listing ? (
        <>
          <h1>{listing.title}</h1>
          <p>${listing.price}</p>
          <p>{listing.condition} · {listing.category}</p>
          <p>{listing.description}</p>
        </>
      ) : (
        <h1>Listing not found</h1>
      )}
    </section>
  );
}

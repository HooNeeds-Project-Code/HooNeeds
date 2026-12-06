import { useState } from 'react';
import ListingForm from '../components/ListingForm.jsx';
import './CreateListing.css';

export default function CreateListing() {
  const [previewed, setPreviewed] = useState(false);

  function previewListing(event) {
    event.preventDefault();
    setPreviewed(true);
  }

  return (
    <section className="create-listing-page" aria-labelledby="sell-title">
      <header className="create-listing-header">
        <h1 id="sell-title">Sell an item</h1>
        <p>Try the listing form. This demo won’t publish or save your item.</p>
      </header>
      <ListingForm onSubmit={previewListing} submitLabel="Try posting" />
      {previewed && (
        <p className="listing-demo-notice" role="status">
          Demo form submitted. Your listing wasn’t published.
        </p>
      )}
    </section>
  );
}

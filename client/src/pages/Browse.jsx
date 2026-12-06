// TODO: Filter sidebar, sort dropdown, listing cards grid, pagination
import { useSearchParams } from 'react-router-dom';
import FilterBar from '../components/FilterBar.jsx';
import ListingCard from '../components/ListingCard.jsx';
import { sampleListings } from '../data/sampleListings.js';

export default function Browse() {
  const [filters] = useSearchParams();
  const search = (filters.get('search') ?? '').trim().toLowerCase();
  const category = filters.get('category');
  const condition = filters.get('condition');
  const minPrice = filters.get('minPrice');
  const maxPrice = filters.get('maxPrice');

  const listings = sampleListings.filter((listing) =>
    listing.title.toLowerCase().includes(search)
    && (!category || listing.category === category)
    && (!condition || listing.condition === condition)
    && (!minPrice || listing.price >= Number(minPrice))
    && (!maxPrice || listing.price <= Number(maxPrice))
  );

  return (
    <section className="page-shell">
      <h1>Browse listings</h1>
      <FilterBar filters={filters} />
      {listings.length === 0 && <p>No listings match your filters.</p>}
      <div className="listing-grid">
        {listings.map((listing) => <ListingCard key={listing.id} {...listing} />)}
      </div>
    </section>
  );
}

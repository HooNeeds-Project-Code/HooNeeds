import "./CreateListing.css";
import ListingForm from "../components/ListingForm";

export default function CreateListing() {
  return (
    <div className="create-listing-page">
      <div className="create-listing-header">
        <h1>Create Listing</h1>

        <p>
          Sell your item to students across campus.
        </p>
      </div>

      <ListingForm />
    </div>
  );
}
// TODO: Pick up to 5 photos and show previews
import { useState } from "react";
import "./ImageUploader.css";

export default function ImageUploader() {
  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);

    const previews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setImages(previews);
  };

  return (
    <div className="image-uploader">
      <label className="upload-zone">
        <div className="upload-content">
          <h3>📸 Upload Photos</h3>
          <p>Choose up to 5 images</p>
        </div>

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleChange}
        />
      </label>

      <div className="preview-grid">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.url}
            alt={`Preview ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
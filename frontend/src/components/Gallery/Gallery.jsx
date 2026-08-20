import "./Gallery.css";

import img4 from "../../assets/image4.jpg";
import img5 from "../../assets/image5.jpg";
import img9 from "../../assets/image9.jpg";
import img10 from "../../assets/image10.jpg";
import img14 from "../../assets/image14.jpg";
import img15 from "../../assets/image15.jpg";
import img24 from "../../assets/image24.jpg";
import img26 from "../../assets/image26.jpg";

const galleryImages = [
  img4,
  img5,
  img9,
  img10,
  img14,
  img15,
  img24,
  img26,
];

function Gallery() {
  return (
    <section className="gallery">

      <h2>Our Coffee Moments</h2>

      <p>
        Every cup tells a story. Explore the warmth and beauty of Brew & Bloom.
      </p>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div className="gallery-item" key={index}>
            <img src={image} alt={`Coffee ${index + 1}`} />
          </div>
        ))}
      </div>

    </section>
  );
}

export default Gallery;
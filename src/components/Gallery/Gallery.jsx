
import { useEffect, useRef, useState } from "react";
import "./Gallery.css";

import photo1 from "../../assets/Gallery/photo1.jpg";
import photo2 from "../../assets/Gallery/photo2.jpg";
import photo3 from "../../assets/Gallery/photo3.jpg";
import photo4 from "../../assets/Gallery/photo4.jpg";
import photo5 from "../../assets/Gallery/photo5.jpg";
import photo6 from "../../assets/Gallery/photo6.jpg";
import photo7 from "../../assets/Gallery/photo7.jpg";
import photo8 from "../../assets/Gallery/photo8.jpg";
import photo9 from "../../assets/Gallery/photo9.jpg";
import photo10 from "../../assets/Gallery/photo10.jpg";
import photo11 from "../../assets/Gallery/photo11.jpg";
import photo12 from "../../assets/Gallery/photo12.jpg";
import photo13 from "../../assets/Gallery/photo13.jpg";
import photo14 from "../../assets/Gallery/photo14.jpg";
import photo15 from "../../assets/Gallery/photo15.jpg";
import photo16 from "../../assets/Gallery/photo16.jpg";
import photo17 from "../../assets/Gallery/photo17.jpg";
import photo18 from "../../assets/Gallery/photo18.jpg";
import photo19 from "../../assets/Gallery/photo19.jpg";
import photo20 from "../../assets/Gallery/photo20.jpg";

const topImages = [
  photo1, photo2, photo3, photo4, photo5,
  photo6, photo7, photo8, photo9, photo10,
];

const bottomImages = [
  photo11, photo12, photo13, photo14, photo15,
  photo16, photo17, photo18, photo19, photo20,
];

function GalleryRow({ images, trackRef, groupRef }) {
  return (
    <div className="gallery-row">
      <div className="gallery-track" ref={trackRef}>
        {[0, 1].map((group) => (
          <div
            className="gallery-group"
            key={group}
            ref={group === 0 ? groupRef : null}
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {images.map((image, index) => (
              <div className="gallery-item" key={index}>
                <img
                  src={image}
                  alt={`Gallery memory ${index + 1}`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Gallery() {
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);
  const topGroupRef = useRef(null);
  const bottomGroupRef = useRef(null);

  const positionRef = useRef(0);
  const touchStartXRef = useRef(0);
  const isTouchingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  // Update both gallery rows together.
  const updateGalleryPosition = () => {
    const topWidth =
      topGroupRef.current?.getBoundingClientRect().width || 0;

    const bottomWidth =
      bottomGroupRef.current?.getBoundingClientRect().width || 0;

    if (!topWidth || !bottomWidth) return;

    const topPosition =
      ((positionRef.current % topWidth) + topWidth) % topWidth;

    const bottomPosition =
      ((positionRef.current % bottomWidth) + bottomWidth) %
      bottomWidth;

    if (topTrackRef.current) {
      topTrackRef.current.style.transform =
        `translate3d(${-topWidth + topPosition}px, 0, 0)`;
    }

    if (bottomTrackRef.current) {
      bottomTrackRef.current.style.transform =
        `translate3d(${-bottomWidth + bottomPosition}px, 0, 0)`;
    }

    const currentIndex =
      Math.floor((topPosition / topWidth) * 10) % 10;

    setActiveIndex(currentIndex);
  };

  // Desktop mouse wheel.
  const handleWheel = (event) => {
    event.preventDefault();

    const delta =
      Math.abs(event.deltaY) > Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;

    positionRef.current -= delta;

    updateGalleryPosition();
  };

  // Mobile: finger touches the gallery.
  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0].clientX;
    isTouchingRef.current = true;
  };

  // Mobile: finger moves horizontally.
  const handleTouchMove = (event) => {
    if (!isTouchingRef.current) return;

    const currentX = event.touches[0].clientX;
    const difference = touchStartXRef.current - currentX;

  positionRef.current -= difference;
    touchStartXRef.current = currentX;

    updateGalleryPosition();
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
  };

  // Pagination dots.
  const handleDotClick = (index) => {
    const topWidth =
      topGroupRef.current?.getBoundingClientRect().width || 0;

    if (!topWidth) return;

    positionRef.current = (topWidth / 10) * index;

    updateGalleryPosition();
  };

  useEffect(() => {
    updateGalleryPosition();

    window.addEventListener("resize", updateGalleryPosition);

    return () => {
      window.removeEventListener("resize", updateGalleryPosition);
    };
  }, []);

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-heading">
        <h2>Our Gallery</h2>
        <p>Beautiful memories, unforgettable moments.</p>
      </div>

      <div
        className="gallery-rows"
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <GalleryRow
          images={topImages}
          trackRef={topTrackRef}
          groupRef={topGroupRef}
        />

        <GalleryRow
          images={bottomImages}
          trackRef={bottomTrackRef}
          groupRef={bottomGroupRef}
        />
      </div>

      <div className="gallery-pagination">
        {Array.from({ length: 10 }, (_, index) => (
          <button
            key={index}
            className={`gallery-dot ${
              activeIndex === index ? "active" : ""
            }`}
            onClick={() => handleDotClick(index)}
            aria-label={`Go to gallery position ${index + 1}`}
            aria-current={
              activeIndex === index ? "true" : undefined
            }
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;

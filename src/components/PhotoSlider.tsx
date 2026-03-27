
import React, { useState, useEffect } from 'react';
import img1 from "src/assets/photo1.jpg";

const PhotoSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Placeholder images - replace with your actual photo

  const photos = [
    "src/components/photo1.jpg.jpeg",

  "src/s3.jpeg",
 // hugging moment
"src/s4.jpeg",
   // walking in nature
  "src/components/photo3.jpeg",
  // cozy in the snow
];


  const captions = [
    "Tha best festival of my life is tha holi.. Celebrated with you",
    "🫣🫣🫣",
    "I wiil remember this photo for my entire life...",
    "So pretty girl",
    "Every moment is best..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div className="photo-slider-container">
      <h2 className="slider-title">Our Beautiful Memories</h2>
      <div className="slider-wrapper">
        <div className="slider-content">
          <div className="photo-frame">
            <img 
              src={photos[currentSlide]} 
              alt={captions[currentSlide]}
              className="slider-image slider-image-animated"
              key={currentSlide}
            />
            <div className="photo-overlay">
              <p className="photo-caption">{captions[currentSlide]}</p>
            </div>
          </div>
        </div>
        
        <div className="slider-dots">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoSlider;

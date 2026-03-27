
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function WasteManagement() {
  const navigate = useNavigate();

  const [mapImage, setMapImage] = useState(null);
  const [hotspots, setHotspots] = useState([]);
  const [images, setImages] = useState([]);

  useEffect(() => {
    const savedMap = sessionStorage.getItem("mapImage");
    setMapImage(savedMap);
  }, []);

  // 📍 CLICK MAP → ADD HOTSPOT
  const handleMapClick = (e) => {
    if (!mapImage) return;

    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setHotspots((prev) => [...prev, { x, y }]);
  };

  // 📸 UPLOAD HOTSPOT IMAGES
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...urls]);
  };

  return (
    <div className="home-container">

      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Back
      </button>

      <div className="main-content">

        {/* 🔥 TOP: MAP */}
        <div className="wm-map-section">
          {mapImage ? (
            <div className="map-wrapper" onClick={handleMapClick}>
              <img src={mapImage} alt="map" className="map-display" />

              {hotspots.map((spot, index) => (
                <div
                  key={index}
                  className="hotspot"
                  style={{
                    left: spot.x + "%",
                    top: spot.y + "%"
                  }}
                />
              ))}
            </div>
          ) : (
            <p>No map available</p>
          )}
        </div>

        {/* 🔥 BOTTOM: HOTSPOT ENTRY + IMAGES */}
        <div className="wm-bottom-section">

          {/* ✅ THIS IS YOUR HOTSPOT ENTRY OPTION */}
          <input type="file" multiple onChange={handleImageUpload} />

          {/* ✅ IMAGE PREVIEW GRID */}
          <div className="image-grid">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="hotspot"
                className="grid-img"
              />
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}

export default WasteManagement;




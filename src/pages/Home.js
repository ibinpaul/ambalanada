import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [mapImage, setMapImage] = useState(null);

  const [entryData, setEntryData] = useState({ count: 0, graph: [] });
  const [exitData, setExitData] = useState({ count: 0, graph: [] });

  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    try {
      const savedMap = sessionStorage.getItem("mapImage");
      if (savedMap) setMapImage(savedMap);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const handleDetect = () => {
    const mockData = {
      count: Math.floor(Math.random() * 100),
      graph: Array.from({ length: 5 }, () =>
        Math.floor(Math.random() * 100)
      ),
    };

    if (mode === "entry") setEntryData(mockData);
    if (mode === "exit") setExitData(mockData);

    setShowModal(false);
    setSelectedFile(null);
  };

  const handleMapUpload = (file) => {
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      sessionStorage.setItem("mapImage", reader.result);
      setMapImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const clearMap = () => {
    sessionStorage.removeItem("mapImage");
    setMapImage(null);
  };

  return (
    <div className="home-container">
      <div className="menu-btn" onClick={() => setMenuOpen(true)}>☰</div>

      {menuOpen && (
        <div className="sidebar">
          <button className="close-btn" onClick={() => setMenuOpen(false)}>✖</button>
          <ul>
            <li onClick={() => navigate("/waste")}>🧹 Waste Management</li>
            <li>⚙ Settings</li>
          </ul>
        </div>
      )}

      <div className="main-content">
        <div className="live-feed">
          <h2>Live Feed</h2>

          <div className="buttons">
            <button onClick={() => { setMode("entry"); setShowModal(true); }}>Entry</button>
            <button onClick={() => { setMode("exit"); setShowModal(true); }}>Exit</button>

            <button onClick={() => {
              setMode("map");
              if (!mapImage) setShowModal(true);
            }}>
              Map
            </button>

            {mapImage && (
              <button onClick={clearMap}>Reset Map</button>
            )}
          </div>

          {mode === "map" && mapImage && (
            <img src={mapImage} alt="map" className="map-display" />
          )}
        </div>

        <div className="data-panel">
          <div className="data-box">
            <h3>Entry</h3>
            <p>Count: {entryData.count}</p>
            <div className="graph">
              {entryData.graph.map((val, i) => (
                <div key={i} style={{ height: val + "px" }}></div>
              ))}
            </div>
          </div>

          <div className="data-box">
            <h3>Exit</h3>
            <p>Count: {exitData.count}</p>
            <div className="graph">
              {exitData.graph.map((val, i) => (
                <div key={i} style={{ height: val + "px" }}></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Upload Image</h3>

            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                setSelectedFile(file);

                if (mode === "map" && file) {
                  handleMapUpload(file);
                  setShowModal(false);
                }
              }}
            />

            {selectedFile && mode !== "map" && (
              <button onClick={handleDetect}>⚡ Detect</button>
            )}

            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
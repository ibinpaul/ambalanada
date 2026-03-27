import React, { useRef, useState } from "react";
import "./Home.css";

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Home() {
  const [entry, setEntry] = useState(0);
  const [exit, setExit] = useState(0);

  const [entryData, setEntryData] = useState([]);
  const [exitData, setExitData] = useState([]);

  const fileInputRef = useRef(null);
  const actionType = useRef(null);

  const handleClick = (type) => {
    actionType.current = type;
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 🚀 FUTURE: send to backend
    // const formData = new FormData();
    // formData.append("image", file);
    // const res = await fetch("/api/detect", {
    //   method: "POST",
    //   body: formData,
    // });
    // const data = await res.json();
    // const detectedCount = data.count;

    // 🔥 TEMP (mock AI output)
    const detectedCount = Math.floor(Math.random() * 20) + 1;

    if (actionType.current === "entry") {
      setEntry(detectedCount);
      setEntryData((prev) => [...prev, detectedCount]);
    } else {
      setExit(detectedCount);
      setExitData((prev) => [...prev, detectedCount]);
    }

    e.target.value = "";
  };

  /* 📊 GRAPH CONFIG */

  const entryChart = {
    labels: entryData.map((_, i) => i + 1),
    datasets: [
      {
        label: "Entry",
        data: entryData,
        borderColor: "cyan",
        tension: 0.3,
      },
    ],
  };

  const exitChart = {
    labels: exitData.map((_, i) => i + 1),
    datasets: [
      {
        label: "Exit",
        data: exitData,
        borderColor: "orange",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="container">

      {/* LEFT */}
      <div className="left-panel">

        {/* LIVE FEED */}
        <div className="live-feed">
          <p>Live Feed</p>

          <div className="feed-buttons">
            <button onClick={() => handleClick("entry")}>Entry</button>
            <button onClick={() => handleClick("exit")}>Exit</button>
          </div>
        </div>

        {/* ENTRY + EXIT GRAPH BOXES */}
        <div className="control-boxes">

          <div className="control-box">
            <h3>Entry: {entry}</h3>
            <Line data={entryChart} />
          </div>

          <div className="control-box">
            <h3>Exit: {exit}</h3>
            <Line data={exitChart} />
          </div>

        </div>

        {/* Hidden Upload */}
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>

      {/* RIGHT */}
      <div className="right-panel">
        <h2>Analysis</h2>

        <div className="analysis-box">
          <p>
            Upload image → AI detects crowd <br />
            Independent of entry/exit
          </p>
        </div>
      </div>

    </div>
  );
}
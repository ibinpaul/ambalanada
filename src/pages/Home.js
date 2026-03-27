import React, { useRef, useState } from "react";
import "./Home.css";
import { analyzeImage } from "../api";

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
  const [analysisCount, setAnalysisCount] = useState(null);
  const [predictionCount, setPredictionCount] = useState(null);
  const [crowdRiskData, setCrowdRiskData] = useState([]);
  const [trend, setTrend] = useState("Awaiting upload");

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

    // Call backend analyze API for current crowd count.
    const data = await analyzeImage(file);

    const detectedCount = Number.isFinite(data?.count) ? data.count : 0;
    const predictedCount = data?.prediction != null ? data.prediction : null;
    const riskGraph = Array.isArray(data?.graph) ? data.graph : [];

    setAnalysisCount(detectedCount);
    setPredictionCount(predictedCount);
    setCrowdRiskData(riskGraph);

    if (data?.trend) {
      setTrend(data.trend);
    } else {
      setTrend(null);
    }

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

  const crowdRiskChart = {
    labels: crowdRiskData.map((_, i) => `T+${i}`),
    datasets: [
      {
        label: "Overcrowd chance",
        data: crowdRiskData,
        borderColor: "red",
        backgroundColor: "rgba(255, 50, 50, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const currentCrowd = analysisCount !== null ? analysisCount : "Awaiting data";

  const now = new Date();
  const currentTime = now.toLocaleTimeString();
  const projectedTime = new Date(now.getTime() + 5 * 60 * 1000).toLocaleTimeString();

  const prediction = predictionCount === null ? "Awaiting data" : predictionCount;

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

        <div className="analysis-container">

          <div className="analysis-box analysis-box--nested">
            <h3>Current Crowd</h3>
            <div className="analysis-subgrid">
              <div className="analysis-subbox">
                <h4>Current Time</h4>
                <p>{currentTime}</p>
              </div>
              <div className="analysis-subbox">
                <h4>Projected Time</h4>
                <p>{projectedTime}</p>
              </div>
            </div>
          </div>

          <div className="analysis-box">
            <h3>Prediction</h3>
            <p>{prediction}</p>
          </div>

          <div className="analysis-box">
            <h3>Overcrowd Chance</h3>
            <div className="analysis-chart">
              <Line data={crowdRiskChart} />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
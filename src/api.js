export const analyzeImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch(`${BASE_URL}/analyze`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`Analysis API error: ${res.status}`);
    }

    const data = await res.json();
    return {
      count: Number.isFinite(data.count) ? data.count : 0,
      prediction: Number.isFinite(data.prediction) ? data.prediction : null,
      graph: Array.isArray(data.graph) ? data.graph : [],
      trend: data.trend || null,
    };
  } catch (err) {
    console.warn("Analysis API failed, fallback mock:", err);
    const count = Math.floor(Math.random() * 50);
    const prediction = Math.max(0, count + Math.floor(Math.random() * 15 - 5));
    return {
      count,
      prediction,
      graph: Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)),
      trend: "Awaiting backend",
    };
  }
};
const BASE_URL = "http://localhost:5000/api";

/* ===== MAP ===== */

export const getMap = async () => {
  const res = await fetch(`${BASE_URL}/map`);
  return res.json();
};

export const saveMap = async (file) => {
  const formData = new FormData();
  formData.append("map", file);

  const res = await fetch(`${BASE_URL}/map`, {
    method: "POST",
    body: formData,
  });

  return res.json();
};

/* ===== HOTSPOTS ===== */

export const getHotspots = async () => {
  const res = await fetch(`${BASE_URL}/hotspot`);
  return res.json();
};

export const addHotspot = async (hotspot) => {
  const res = await fetch(`${BASE_URL}/hotspot`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(hotspot),
  });

  return res.json();
};
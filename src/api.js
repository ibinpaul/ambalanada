export const analyzeImage = async (file) => {
  await new Promise((res) => setTimeout(res, 1000));

  return {
    count: Math.floor(Math.random() * 50),
    graph: Array.from({ length: 10 }, () =>
      Math.floor(Math.random() * 10)
    ),
  };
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
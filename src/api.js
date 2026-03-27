export const analyzeImage = async (file) => {
  await new Promise((res) => setTimeout(res, 1000));

  return {
    count: Math.floor(Math.random() * 50),
    graph: Array.from({ length: 10 }, () =>
      Math.floor(Math.random() * 10)
    ),
  };
};

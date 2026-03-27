import React from "react";

export default function ImageUpload({ onUpload }) {
  const handleChange = (e) => {
    const file = e.target.files[0];
    console.log("FILE SELECTED:", file); // DEBUG

    if (file) {
      onUpload(file);
    }
  };

  return (
    <input type="file" accept="image/*" onChange={handleChange} />
  );
}
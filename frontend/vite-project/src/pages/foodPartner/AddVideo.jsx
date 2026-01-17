import React, { useState } from "react";
import "../../style/theme.css"; // main theme variables
import "./AddVideo.css"; // page-specific styles

const AddVideo = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!videoFile || !name || !description) {
      alert("Please fill all fields and select a video.");
      return;
    }

    console.log({ videoFile, name, description });
    setVideoFile(null);
    setName("");
    setDescription("");
  };

  return (
    <div className="profile-container add-video-container">
      <h1 className="partner-name">Add New Video</h1>
      <form className="video-form" onSubmit={handleSubmit}>
        <label className="input-label">
          Video File
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files[0])}
            className="input-field"
          />
        </label>

        <label className="input-label">
          Video Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter video name"
            className="input-field"
          />
        </label>

        <label className="input-label">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            className="input-field textarea-field"
          />
        </label>

        <button type="submit" className="btn-submit">
          Upload Video
        </button>
      </form>
    </div>
  );
};

export default AddVideo;

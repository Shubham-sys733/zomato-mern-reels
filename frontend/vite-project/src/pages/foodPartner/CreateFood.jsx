import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState(null);
  const [videoURL, setVideoURL] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef();

  // Video preview cleanup
  useEffect(() => {
    if (video) {
      const url = URL.createObjectURL(video);
      setVideoURL(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setVideoURL(null);
    }
  }, [video]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!name || !description || !video) {
      return setError("All fields including video are required");
    }

    let token = localStorage.getItem("token");
    if (!token) return setError("⚠ Please login first as a food partner");
    try {
      token = JSON.parse(token);
    } catch {
      // fallback in case token is not JSON
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", video);

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/food", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage(res.data.message || "Food uploaded successfully!");

      // Reset form
      setName("");
      setDescription("");
      setVideo(null);
      fileInputRef.current.value = "";
    } catch (err) {
      setError(err.response?.data?.message || "❌ Failed to upload food");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Create Food Item</h2>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Food Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(""); setMessage("");
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setError(""); setMessage("");
            }}
            required
          />
        </div>

        <div className="form-group">
          <label>Video</label>
          <input
            type="file"
            accept="video/*"
            ref={fileInputRef}
            onChange={(e) => setVideo(e.target.files[0])}
            required
          />
        </div>

        {videoURL && (
          <div className="video-preview">
            <video width="100%" height="240" controls>
              <source src={videoURL} type={video.type} />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        <button className="button" type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload Food"}
        </button>
      </form>
    </div>
  );
};

export default CreateFood;

import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../style/Profile.css";

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [photo, setPhoto] = useState(
    "https://cdn-front.freepik.com/images/ai/image-generator/cover/image-generator-header.webp?w=3840&h=1920&q=90"
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const videoRefs = useRef([]);

  const fallbackVideos = [
    {
      name: "Video 1",
      src: "https://sample-videos.com/video123/mp4/240/big_buck_bunny_240p_10mb.mp4",
      thumbnail: "https://via.placeholder.com/240x135.png?text=Video+1",
    },
    {
      name: "Video 2",
      src: "https://sample-videos.com/video123/mp4/240/sintel_trailer-240p.mp4",
      thumbnail: "https://via.placeholder.com/240x135.png?text=Video+2",
    },
    {
      name: "Video 3",
      src: "https://sample-videos.com/video123/mp4/240/tears_of_steel_240p.mp4",
      thumbnail: "https://via.placeholder.com/240x135.png?text=Video+3",
    },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/food-partner/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
            },
          }
          
        );

        if (!res.data || !res.data.foodPartner)
          throw new Error("Profile not found");

        const data = res.data.foodPartner;

        const videosData =
          Array.isArray(data.foodItems) && data.foodItems.length > 0
            ? data.foodItems.map((v, idx) => ({
                name: v.name || `Video ${idx + 1}`,
                src:
                  v.videoUrl ||
                  fallbackVideos[idx % fallbackVideos.length].src,
                thumbnail:
                  v.thumbnail ||
                  fallbackVideos[idx % fallbackVideos.length].thumbnail,
              }))
            : fallbackVideos;

        setProfile({
          businessName: data.businessName || "N/A",
          address: data.address || "N/A",
          totalMeals: data.totalMeals || 0,
          customersServed: data.customersServed || 0,
          videos: videosData,
        });

        setPhoto(data.photo || photo);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  useEffect(() => {
    if (!videoRefs.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!video) return;
          try {
            entry.isIntersecting ? video.play() : video.pause();
          } catch {}
        });
      },
      { threshold: 0.6 }
    );

    videoRefs.current.forEach((video) => video && observer.observe(video));
    return () => observer.disconnect();
  }, [profile]);

  if (loading) return <div className="loading">Loading profile...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!profile) return null;

  return (
    <div className="profile-page">
      <h1 className="page-title">Food Partner Profile</h1>

      {/* ✅ Correct Add Food Item Button */}
      <button
        onClick={() => navigate("/create-food")}
        className="add-food-btn"
        style={{
          padding: "10px 20px",
          background: "#4CAF50",
          color: "white",
          fontSize: "16px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ➕ Add Food Item
      </button>

      <div className="profile-card">
        <div className="profile-header">
          <img src={photo} alt="Profile" className="profile-photo" />
          <div className="profile-info">
            <p className="business-name">{profile.businessName}</p>
            <p className="address">{profile.address}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat">
            <p className="label">Total Meals</p>
            <p className="value">{profile.totalMeals}</p>
          </div>
          <div className="stat">
            <p className="label">Customers Served</p>
            <p className="value">{profile.customersServed}</p>
          </div>
        </div>

        <div className="divider"></div>

        <div className="videos-grid">
          {profile.videos.length ? (
            profile.videos.map((video, idx) => (
              <div key={idx} className="video-box">
                <video
                  ref={(el) => (videoRefs.current[idx] = el)}
                  src={video.src}
                  poster={video.thumbnail}
                  className="video-thumbnail"
                  controls
                  muted
                  loop
                  playsInline
                />
                <p>{video.name}</p>
              </div>
            ))
          ) : (
            <p className="no-videos">No videos uploaded</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

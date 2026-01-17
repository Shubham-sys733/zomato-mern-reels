import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../style/reels.css";

const Feed = () => {
  const [foods, setFoods] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const videoRefs = useRef([]);
  const navigate = useNavigate(); // must be top-level

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:3000/api/food");
        setFoods(res.data.foods || []);
      } catch (err) {
        console.error("Error fetching food:", err.message);
        setError("Failed to load food items");
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  // Play only visible video
  useEffect(() => {
    const handlePlay = (currentVideo) => {
      videoRefs.current.forEach((v) => {
        if (v && v !== currentVideo) v.pause();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            handlePlay(video);
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.75 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [foods]);

  if (loading) return <div className="loading">Loading food items...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="reels-container">
      {foods.map((food, index) => (
        <div className="reel-item" key={food._id}>
          <video
            className="reel-video"
            src={food.video || `/videos/video4.mp4`}
            loop
            muted
            playsInline
            controls={false}
            preload="metadata"
            poster={food.poster || "/profile.png"}
            ref={(el) => (videoRefs.current[index] = el)}
          />

          <div className="video-overlay">
            <div className="video-description" aria-hidden={false}>
              <strong className="partner-name">
                {food.foodPartner?.businessName || "Unknown Partner"}
              </strong>
              <p className="desc-text">{food.description || food.name}</p>
            </div>

            <button
              className="visit-store-button"
              onClick={() => {
                const partnerId = food.foodPartner?._id;
                if (partnerId) navigate(`/partner/${partnerId}`);
                else alert(`Visit ${food.foodPartner?.businessName || "store"}!`);
              }}
            >
              Visit Store
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;

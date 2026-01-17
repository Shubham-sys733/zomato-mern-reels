import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/general/Home";
import Feed from "./pages/general/Feed";

// User Auth
import UserLogin from "./pages/auth/UserLogin";
import UserRegister from "./pages/auth/UserRegister";

// Partner Auth
import FoodPartnerLogin from "./pages/auth/FoodPartnerLogin";
import FoodPartnerRegister from "./pages/auth/FoodPartnerRegister";

// Profile
import Profile from "./pages/foodPartner/Profile"; // Use same profile component for own & partner
import AddVideo from "./pages/foodPartner/AddVideo"; // <-- import your new page

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Home />} />

      {/* User Auth Routes */}
      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/user/register" element={<UserRegister />} />

      {/* Partner Auth Routes */}
      <Route path="/partner/login" element={<FoodPartnerLogin />} />
      <Route path="/partner/register" element={<FoodPartnerRegister />} />

      {/* Feed Page */}
      <Route path="/feed" element={<Feed />} />

      {/* Profile Pages */}
      <Route path="/profile/:id" element={<Profile />} /> {/* own profile */}
      <Route path="/partner/:id" element={<Profile />} /> {/* partner profile */}

      {/* Add Video Page */}
      <Route path="/add-video" element={<AddVideo />} /> {/* <-- new route */}

      {/* Catch-all / 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

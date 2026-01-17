import React from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/general/Home";
import AuthChoice from "../pages/auth/AuthChoice";
import UserRegister from "../pages/auth/UserRegister";
import UserLogin from "../pages/auth/UserLogin";
import FoodPartnerRegister from "../pages/auth/FoodPartnerRegister";
import FoodPartnerLogin from "../pages/auth/FoodPartnerLogin";
import CreateFood from "../pages/foodPartner/CreateFood";
import Profile from "../pages/foodPartner/Profile"; // ✅ Import Profile

export default function AppRoutes() {
  return (
    <Routes>
      {/* Landing / Auth Choice */}
      <Route path="/" element={<AuthChoice />} />
      <Route path="/auth" element={<AuthChoice />} />

      {/* User Auth */}
      <Route path="/user/register" element={<UserRegister />} />
      <Route path="/user/login" element={<UserLogin />} />

      {/* Food Partner Auth */}
      <Route path="/partner/register" element={<FoodPartnerRegister />} />
      <Route path="/partner/login" element={<FoodPartnerLogin />} />

      {/* Food Partner Actions */}
      <Route path="/create-food" element={<CreateFood />} />

      {/* Profile */}
  <Route path="/profile" element={<Profile />} />  {/* ✅ lowercase path */}
  {/* partner public profile by id (used from reels 'Visit Store') */}
  <Route path="/partner/:id" element={<Profile />} />

      {/* General / Reels */}
      <Route path="/home" element={<Home />} />

      {/* Fallback */}
      <Route path="*" element={<AuthChoice />} />
    </Routes>
  );
}

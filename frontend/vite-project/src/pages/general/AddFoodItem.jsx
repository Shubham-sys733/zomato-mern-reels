import React, { useState } from "react";
import axios from "axios";

export default function AddFoodItem() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [msg, setMsg] = useState("");

  const submitFood = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/food/add", {
        name, price
      });
      setMsg("Food item added successfully!");
    } catch (err) {
      setMsg("Error adding food item");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Food Item</h2>

      {msg && <p>{msg}</p>}

      <form onSubmit={submitFood}>
        <input 
          type="text" 
          placeholder="Food Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input 
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button type="submit" className="button">Add</button>
      </form>
    </div>
  );
}

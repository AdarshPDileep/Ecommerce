import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProduct = {
      title,
      price,
      description,
      imageUrl,
    };

    try {
      const res = await axios.post("http://localhost:8080/api/products", newProduct);
      console.log("Product saved:", res.data);
      alert("Product added successfully!");
      navigate("/homepage");
    } catch (err) {
      console.error("Error saving product:", err);
      alert("Failed to add product");
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow-lg p-4" style={{ maxWidth: "600px", margin: "auto" }}>
        <h2 className="text-center mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter product title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          
          <div className="mb-3">
            <label className="form-label fw-bold">Price</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter product price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          
          <div className="mb-3">
            <label className="form-label fw-bold">Description</label>
            <textarea
              className="form-control"
              placeholder="Enter product description"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>

          
          <div className="mb-3">
            <label className="form-label fw-bold">Image URL</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
            />
          </div>

         
          <div className="d-flex justify-content-between mt-4">
            <button type="submit" className="btn btn-primary">
              + Add Product
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => navigate("/homepage")}
            >
              ← Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;

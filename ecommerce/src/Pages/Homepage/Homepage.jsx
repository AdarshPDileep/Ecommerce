import React, { useEffect, useState } from "react";
import "../Homepage/Homepage.css";
import crsl1 from "../../assets/Images/1crsl.jpg";
import crsl2 from "../../assets/Images/2crsl.jpg";
import crsl3 from "../../assets/Images/3crsl.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';

import axios from "axios";
import { Link } from "react-router-dom";

function Homepage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/products");
        setProducts(response.data);
        console.log("Fetched products:", response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  // Scroll to section by id
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Carousel Section */}
      <div id="homepageCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={crsl1} className="d-block w-100 carousel-img" alt="Style" />
            <div className="carousel-caption d-none d-md-block">
              <h3>Discover Your Style</h3>
              <button className="btn btn-dark" onClick={() => scrollToSection("latest")}>
                Buy Now
              </button>
            </div>
          </div>
          <div className="carousel-item">
            <img src={crsl2} className="d-block w-100 carousel-img" alt="Season" />
            <div className="carousel-caption d-none d-md-block">
              <h3>Fashion for Every Season</h3>
            </div>
          </div>
          <div className="carousel-item">
            <img src={crsl3} className="d-block w-100 carousel-img" alt="Elegance" />
            <div className="carousel-caption d-none d-md-block">
              <h3>Elegance in Every Thread</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Collection Section */}
      <section id="latest" className="container mt-5">
        <h2 className="text-center mb-4">Latest Collection</h2>
        <div className="row g-4 justify-content-center">
          {products.length > 0 ? (
            products.map((item) => (
              <div key={item.id} className="col-md-4">
                <div className="card h-100 product-card">
                  <div className="image-container">
                    <img src={item.imageUrl} alt={item.title} className="product-img" />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">{item.description}</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <strong>&#8377;{item.price}</strong>
                      <Link to={`/detailpage/${item.id}`} className="btn btn-dark btn-sm">
                        Buy
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No products available. Add some!</p>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section container mt-5 mb-5">
        <h2 className="text-center mb-4">Our Services</h2>
        <div className="row g-4 justify-content-center">
          <div className="col-md-4 text-center">
            <div className="service-card p-4 border rounded shadow-sm h-100">
              <i className="bi bi-truck fs-1 mb-3"></i>
              <h5>Fast Delivery</h5>
              <p>Get your favorite fashion delivered quickly to your doorstep, hassle-free.</p>
            </div>
          </div>
          <div className="col-md-4 text-center">
            <div className="service-card p-4 border rounded shadow-sm h-100">
              <i className="bi bi-arrow-counterclockwise fs-1 mb-3"></i>
              <h5>Easy Returns</h5>
              <p>Not satisfied? Enjoy our simple return process within 14 days of purchase.</p>
            </div>
          </div>
          <div className="col-md-4 text-center">
            <div className="service-card p-4 border rounded shadow-sm h-100">
              <i className="bi bi-headset fs-1 mb-3"></i>
              <h5>24/7 Support</h5>
              <p>Our friendly support team is always ready to help you with your questions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section container mt-5 mb-5 p-4 rounded">
        <h2>About Glimpze</h2>
        <p>
          At Glimpze, we believe fashion is the ultimate form of self‑expression.
          Our curated collection blends timeless elegance with modern trends,
          providing you with styles that fit every occasion.<br />
          Every piece in our collection is thoughtfully chosen for quality, comfort,
          and style, ensuring that your wardrobe stays relevant season after season.<br />
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section container mt-5 mb-5">
        <h2 className="text-center mb-4">Contact Us</h2>
        <form className="contact-form">
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Your Name" />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Your Email" />
          </div>
          <div className="mb-3">
            <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="btn btn-dark">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default Homepage;

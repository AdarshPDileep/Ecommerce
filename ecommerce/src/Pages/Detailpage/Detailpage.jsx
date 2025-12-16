import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./DetailPage.css";

function DetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

 
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/products/${id}`);
      alert("Product deleted successfully!");
      navigate("/homepage");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  
  const handleUpdate = () => {
    navigate(`/update/${id}`);
  };

  if (!product) return <p className="text-center mt-5">Loading product...</p>;

  return (
    <div className="detail-container">
      <div className="detail-image">
        <img src={product.imageUrl} alt={product.title} />
      </div>

      <div className="detail-info">
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <div className="detail-price">&#8377;{product.price}</div>

        <div className="detail-buttons">
          <button className="btn btn-update" onClick={handleUpdate}>
            Update
          </button>
          <button className="btn btn-delete" onClick={handleDelete}>
            Delete
          </button>
        </div>

        <Link to="/homepage" className="detail-back">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default DetailPage;

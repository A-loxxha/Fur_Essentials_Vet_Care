import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { _id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
  fetch(`${import.meta.env.VITE_API_URL}/products/${_id}`)
    .then((response) => {
      if (!response.ok) throw new Error("Product not found");
      return response.json();
    })
    .then((data) => setProduct(data))
    .catch((error) => console.error(error));
}, [_id]);

  if (!product) {
    return <p>Loading Products...</p>;
  }

  function handleAdd() {
    addToCart(product);
    navigate("/checkout");
  }

  return (
    <section className="product-details">
        <div className="product-wrapper">
          <div className="card">
          <Link className="btn btn-secondary" to="/store">← Back to store</Link>
          <img src={product.thumbnail} alt={product.title} />
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p><strong>Price:</strong> Ksh {product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Rating:</strong> {product.rating}</p>
          <button className="btn btn-dark" onClick={handleAdd}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}
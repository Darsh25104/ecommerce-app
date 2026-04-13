import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../services/api";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    getProduct(id).then(res => setProduct(res.data));
  }, [id]);

  return (
    <div>
      <Link to="/">Back to Products</Link>
      <Link to="/cart" style={{ marginLeft: "10px" }}>Go to Cart</Link>

      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      <button onClick={() => {
        console.log("CLICK WORKING");
        addToCart(product);
        alert(`${product.title} added to cart!`);
      }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetail;
import React from "react";
import "./ProductCard.css";

function ProductCard({ image, name, price, inStock }) {
  return (
    <div className="card">
      <div className="image-container">
        <img src={image} alt={name} />
      </div>

      <h2>{name}</h2>
      <p className="price">${price}</p>

      <span className={inStock ? "badge in-stock" : "badge out-stock"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;

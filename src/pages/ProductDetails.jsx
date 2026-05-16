import products from "../data/products.json";
import { useContext, useEffect, useState } from "react";
import { fetchProducts } from "../services/api.js";
import { useParams, Link } from "react-router-dom";
import "../styles/pages/ProductDetails.css";
import { ProductContext } from "../context/ProductContext.jsx"

function ProductDetails() {
    const { slug } = useParams();

    const { products, loading } = useContext(ProductContext);
    const product = products.find(
        p => p.slug === slug
    );

    if (loading) return <h1>Loading...</h1>

    if (!product) return <h1>Product not found</h1>

    return (
        <div className="product-details">
            <div className="product-details-image">
                <img src={product.image} alt={product.name} />
            </div>
            <div className="product-details-content">
                <h1>{product.name}</h1>
                <p>Price: {product.price}</p>
                <p>{product.description}</p>
                <Link to="/products">Back To Products</Link>
            </div>
        </div>
    );

}

export default ProductDetails;
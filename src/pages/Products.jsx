import products from "../data/products.json";
import { fetchProducts } from "../services/api.js";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { ProductContext } from "../context/ProductContext.jsx";

function Products() {

    const { products, loading } = useContext(ProductContext);

    if (loading) return <h1>Loading...</h1>

    return (
        <div className="products-container">
            <h1>Products</h1>
            <div className="products-grid">
                {products.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}

export default Products
import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { fetchProducts } from "../services/api.js";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import "../styles/pages/Home.css";
import { ProductContext } from "../context/ProductContext.jsx";

function Home() {

    const { products, loading } = useContext(ProductContext);

    if (loading) return <h1>Loading...</h1>

    const featured = products.slice(0, 3);

    return (
        <div className="home">

            {/* Hero */}
            <Link to="/products" className="hero" >
                <h1>Shop the Latest Products</h1>
                <p>Simple, fast, and clean shopping experience</p>
            </Link >

            {/* Featured Products */}
            < section className="featured" >
                <h2>Featured Products</h2>

                <div className="featured-grid">
                    {featured.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </section >

        </div >
    );
}

export default Home;
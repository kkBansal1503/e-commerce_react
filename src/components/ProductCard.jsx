import { Link } from "react-router-dom";
import "../styles/components/ProductCard.css";

function ProductCard({ product }) {
    return (
        <Link to={`/products/${product.slug}`} className="product-card-link">
            <div className="product-card">
                <div className="product-card-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-card-content">
                    <h3>{product.name}</h3>
                    <p>${product.price}</p>
                </div>
            </div>
        </Link>
    );
}

export default ProductCard
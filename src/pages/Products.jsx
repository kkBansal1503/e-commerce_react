import products from "../data/products.json";
import { Link } from "react-router-dom";

function Products() {

    const products = [
        { id: 1, name: "Smartphone", price: "$499", slug: "smartphone" },
        { id: 2, name: "Laptop", price: "$999", slug: "laptop" },
        { id: 3, name: "Headphones", price: "$199", slug: "headphones" },
    ]

    return (
        <div>
            <h1>Products</h1>

            {products.map(p => (
                <div key={p.id}>
                    <h3>{p.name}</h3>
                    <p>{p.price}</p>

                    <Link to={`/products/${p.slug}`}>View</Link>
                </div>
            ))}

        </div>
    );
}

export default Products
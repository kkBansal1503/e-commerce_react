import products from "../data/products.json";
import { useParams } from "react-router-dom";

function ProductDetails() {
    const { slug } = useParams();

    const products = [
        { id: 1, name: "Smartphone", price: "$499", slug: "smartphone" },
        { id: 2, name: "Laptop", price: "$999", slug: "laptop" },
        { id: 3, name: "Headphones", price: "$199", slug: "headphones" },
    ]

    const product = products.find(p => p.slug === slug);

    if (!product) return <h1>Product not found</h1>

    return (
        <div>
            <h1>{product.name}</h1>
            <p>Price: {product.price}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc efficitur commodo.</p>
        </div>
    );

}

export default ProductDetails;
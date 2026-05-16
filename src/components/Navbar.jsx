import { Link } from "react-router-dom";
import "../styles/components/Navbar.css";

function Navbar() {
    return (
        <nav>
            <Link to="/">Home</Link>
            {" | "}
            <Link to="/products">Products</Link>
            {" | "}
            <Link to="/profile">Profile</Link>
        </nav>
    );
}

export default Navbar;
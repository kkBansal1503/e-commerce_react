import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Profile from "./pages/Profile";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>

    </>
  );
}

export default App

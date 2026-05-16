import { Routes , Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';

import Home from "./pages/Home";
import Products from "./pages/Products";
import Profile from "./pages/Profile";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
      </Routes>

    </>
  );
}

export default App

import Bags from "./Components/Bags";
import Navbar from "./Components/Navbar";
import Shoes from "./Components/Shoes";
import Home from "./Components/Home";
import AddToCart from "./Components/AddToCart";
import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <div>
      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/Shoes" element={<Shoes />} />
          <Route path="/Bags" element={<Bags />} />
          <Route path="/AddToCart" element={<AddToCart />} />
        </Route>
      </Routes>
    </div >
  )
}
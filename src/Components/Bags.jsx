import { useContext } from "react";
import { CartContext } from "../Context";

// Import images
import bagImg1 from "../Imgs/bag (1).jpg";
import bagImg2 from "../Imgs/bag (2).jpg";
import bagImg3 from "../Imgs/bag (3).jpg";
import bagImg4 from "../Imgs/bag (4).jpg";
import bagImg5 from "../Imgs/bag (5).jpg";

const products = [
  {
    id: 6,
    image: bagImg1,
    title: "Travel Duffel Bag with Shoe Compartment",
    rating: "★★★★☆",
    reviews: "2,145",
    bought: "800+ bought in past month",
    price: "59.99",
    delivery: "Thu, Aug 21",
    shipsTo: "Ships to Pakistan",
  },
  {
    id: 7,
    image: bagImg2,
    title: "Leather Laptop Backpack for Men & Women",
    rating: "★★★★★",
    reviews: "5,870",
    bought: "1K+ bought in past month",
    price: "79.50",
    oldPrice: "99.99",
    delivery: "Thu, Aug 21",
    shipsTo: "Ships to Pakistan",
  },
  {
    id: 8,
    image: bagImg3,
    title: "Waterproof Hiking Backpack 40L",
    rating: "★★★★☆",
    reviews: "3,002",
    bought: "600+ bought in past month",
    price: "45.99",
    delivery: "Thu, Aug 21",
    shipsTo: "Ships to Pakistan",
  },
  {
    id: 9,
    image: bagImg4,
    title: "Casual Tote Handbag for Women",
    rating: "★★★★☆",
    reviews: "9,500",
    price: "25.49",
    oldPrice: "32.90",
    delivery: "Thu, Aug 21",
    shipsTo: "Ships to Pakistan",
  },
  {
    id: 10,
    image: bagImg5,
    title: "Sports Gym Bag with Wet Pocket",
    rating: "★★★★☆",
    reviews: "4,210",
    bought: "300+ bought in past month",
    price: "39.99",
    delivery: "Aug 26 - Sep 2",
    shipsTo: "Ships to Pakistan",
  }
];

function ProductCard({ product }) {
  const { addToCart, message } = useContext(CartContext);

  return (
    <div className="bg-white border border-gray-300 rounded-xl shadow-sm hover:shadow-lg transition p-4 flex flex-col">


      {message && (
        <div className="bg-black/25 text-white  rounded shadow-lg text-2xl fixed top-13 left-1/2 z-50 flex justify-center items-center h-screen w-full transform -translate-x-1/2  px-4 py-2 ">
          {message}
        </div>
      )}

      <img
        src={product.image}
        alt={product.title}
        className="w-full h-52 object-contain rounded-md mb-3"
      />
      <h2 className="text-base font-semibold text-black leading-snug">{product.title}</h2>

      <div className="flex items-center mt-1 text-sm text-gray-600">
        <span className="text-yellow-500">{product.rating}</span>
        <span className="ml-2">({product.reviews})</span>
      </div>

      {product.bought && (
        <p className="text-xs text-gray-500 mt-1">{product.bought}</p>
      )}

      <div className="mt-2">
        <span className="text-lg font-bold text-black">${product.price}</span>
        {product.oldPrice && (
          <span className="text-sm text-gray-500 line-through ml-2">
            ${product.oldPrice}
          </span>
        )}
      </div>

      <p className="text-xs text-gray-600 mt-1">
        Delivery <span className="font-semibold">{product.delivery}</span>
      </p>
      <p className="text-xs text-gray-500">{product.shipsTo}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-5 bg-black text-white cursor-pointer py-2 px-4 rounded-full hover:bg-[#353535] transition duration-200"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default function Bags() {
  return (
    <div className="bg-[#ccc] min-h-screen p-20">


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

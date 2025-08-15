import { useContext } from "react";
import { CartContext } from "../Context";

// Import shoe imag
import shoesImg1 from "../Imgs/shoes img (1).jpg";
import shoesImg2 from "../Imgs/shoes img (2).jpg";
import shoesImg3 from "../Imgs/shoes img (3).jpg";
import shoesImg4 from "../Imgs/shoes img (4).jpg";

const products = [
    {
        id: 1,
        image: shoesImg1,
        title: "Men's Running Sneakers",
        rating: "★★★★☆",
        reviews: "1,200",
        bought: "500+ bought in past month",
        price: "69.99",
        oldPrice: "89.99",
        delivery: "Thu, Aug 21",
        shipsTo: "Ships to Pakistan",
    },
    {
        id: 2,
        image: shoesImg2,
        title: "Women's Stylish Walking Shoes",
        rating: "★★★★★",
        reviews: "3,500",
        bought: "1K+ bought in past month",
        price: "59.99",
        delivery: "Thu, Aug 21",
        shipsTo: "Ships to Pakistan",
    },
    {
        id: 3,
        image: shoesImg3,
        title: "Unisex Sports Trainers",
        rating: "★★★★☆",
        reviews: "980",
        bought: "300+ bought in past month",
        price: "49.99",
        oldPrice: "64.50",
        delivery: "Thu, Aug 21",
        shipsTo: "Ships to Pakistan",
    },
    {
        id: 4,
        image: shoesImg4,
        title: "Casual Slip-On Shoes",
        rating: "★★★★☆",
        reviews: "2,150",
        price: "39.99",
        delivery: "Aug 26 - Sep 2",
        shipsTo: "Ships to Pakistan",
    },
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
                className=" bg-black text-white cursor-pointer py-2 px-4 rounded-full hover:bg-[#353535] transition duration-200 mt-5"
            >
                Add to Cart
            </button>
        </div>
    );
}

export default function Shoes() {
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

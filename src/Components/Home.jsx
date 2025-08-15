import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="h-[100dvh]  bg-[#1a1a1a] flex flex-col ">
            {/* Hero Section */}
            <div className="flex-1 flex flex-col justify-center items-center px-6 text-center">
                <h1 className="text-white text-7xl md:text-8xl font-extrabold tracking-tight">
                    ShopStyle
                </h1>
                <p className="text-[#ccc] mt-4 text-lg md:text-xl max-w-xl">
                    Discover our premium collection of shoes and bags. Minimal design, maximum style.
                </p>
            </div>

            {/* Category Section */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
                {/* Shoes */}
                <div className="relative group overflow-hidden cursor-pointer">
                    <img
                        src="https://images.unsplash.com/photo-1528701800489-20be9c5e1a09"
                        alt="Shoes"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-[#1a1a1a] bg-opacity-50 flex flex-col justify-center items-center text-white transition duration-500 group-hover:bg-opacity-30">
                        <h2 className="text-5xl font-bold tracking-wider">Shoes</h2>
                        <Link className="mt-3 text-lg border-b border-[#ccc] pb-1 group-hover:border-white transition" to="/shoes">
                            Explore Collection
                        </Link>
                    </div>
                </div>

                {/* Bags */}
                <div className="relative group overflow-hidden cursor-pointer">
                    <img
                        src="https://images.unsplash.com/photo-1600185365483-26d7d65a1a4e"
                        alt="Bags"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-[#1a1a1a] bg-opacity-50 flex flex-col justify-center items-center text-white transition duration-500 group-hover:bg-opacity-30">
                        <h2 className="text-5xl font-bold tracking-wider">Bags</h2>
                        <Link className="mt-3 text-lg border-b border-[#ccc] pb-1 group-hover:border-white transition" to="/Bags">
                            Explore Collection
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

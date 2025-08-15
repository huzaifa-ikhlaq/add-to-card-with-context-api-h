import { Link, Outlet } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context";

export default function Navbar() {

    const { cart } = useContext(CartContext);
    const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className=''>
            <div className="print:hidden bg-black flex justify-between items-center fixed z-10 w-full py-3 px-4">
                {/* left-side  */}
                <div className='text-2xl text-white font-bold'>ShopStyle</div>
                {/* right-side */}
                <div className='flex items-center gap-5 mr-5'>
                    <Link className='text-white text-lg font-medium cursor-pointer' to='/'>Home</Link>
                    <Link className='text-white text-lg font-medium cursor-pointer' to='/Shoes'>Shoes</Link>
                    <Link className='text-white text-lg font-medium cursor-pointer' to='/Bags'>Bags</Link>
                    <Link className='text-white text-lg font-medium relative cursor-pointer' to='/AddToCart'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 16 16">
                            <path fill="#fff" d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607L1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4a2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4a2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2a1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2a1 1 0 0 1 0-2" strokeWidth="0.5" stroke="#fff" />
                        </svg>
                        {/* Cart Count Badge */}
                        {totalItems >= 0 &&
                            (<span className="absolute -top-1.5 -right-2.5 bg-red-500 text-white text-[12px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-md">
                                {totalItems}
                            </span>)
                        }
                    </Link>
                    <span className='cursor-pointer '>


                    </span>
                </div>
            </div>
            <div className=''>
                <Outlet />
            </div>
        </div>
    )
}

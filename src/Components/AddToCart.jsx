import { useContext } from "react";
import { CartContext } from "../Context";

export default function AddToCart() {
    const { cart, deleteFromCart, addToCart, removeFromCart, message } = useContext(CartContext);

    if (Object.keys(cart).length === 0) { // ✅ Fixed
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-xl text-black  font-semibold">Your cart is empty</p>
            </div>
        );
    }

    const cartItems = Object.values(cart); // array of {product, quantity}

    const total = cartItems.reduce(
        (sum, { product, quantity }) => sum + product.price * quantity,
        0
    );

    const totalQuantity = cartItems.reduce((sum, { quantity }) => sum + quantity, 0);


    return (
        <div className="min-h-screen bg-[#ccc] p-6 flex flex-col gap-6 pt-20">


            {message && (
                <div className="bg-black/70 text-white  rounded shadow-lg text-2xl fixed top-13 left-1/2 z-50 flex justify-center items-center h-screen w-full transform -translate-x-1/2  px-4 py-2 ">
                    {message}
                </div>
            )}

            {/* Cart Items */}
            {cartItems.map(({ product, quantity }) => (
                <div
                    key={product.id}
                    className="print:hidden flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                >
                    {/* Product Image */}
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-24 h-24 object-contain rounded-md"
                    />

                    {/* Product Info */}
                    <div className="flex justify-between w-full">
                        <div className="flex flex-col">
                            <h2 className="text-lg font-semibold text-black">{product.title}</h2>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3 mt-2">

                                <button onClick={() => deleteFromCart(product.id)} className=' cursor-pointer mr-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                                    </svg>
                                </button>

                                <button
                                    onClick={() => removeFromCart(product.id)}
                                    className="bg-gray-300 hover:bg-gray-400 cursor-pointer  px-2 rounded transition"
                                >
                                    -
                                </button>
                                <span className="text-lg">{quantity}</span>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="bg-gray-300 hover:bg-gray-400 cursor-pointer  px-2 rounded transition"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-center">
                            <p className="text-lg font-semibold text-black">
                                ${product.price} x {quantity} ={" "}
                                <span className="text-green-600">
                                    ${(product.price * quantity).toFixed(2)}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            ))}

            {/* Bottom Total + Print */}
            <div className="print:hidden bg-black text-white rounded-lg shadow-lg p-4 flex justify-between items-center">
                <div>
                    <button
                        onClick={() => window.print()}
                        className="bg-white text-black font-semibold cursor-pointer px-4 py-2 rounded-full hover:bg-gray-200 transition"
                    >
                        Print Bill
                    </button>
                </div>
                <div className="text-right">
                    <p className="text-lg font-medium">Total items: {totalQuantity}</p>
                    <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
                </div>
            </div>

            {/* Printable Receipt */}
            <div className="hidden print:block mx-auto w-full bg-white p-4 rounded-lg ">
                <div className="flex flex-col w-full  gap-4 mx-auto border border-gray-300 rounded-md p-4">

                    {/* Brand Header */}
                    <div className="text-center border-b border-gray-300 pb-3">
                        <h1 className="text-3xl font-bold text-gray-900 tracking-wide">ShopStyle</h1>
                        <p className="text-sm text-gray-600">Located in Lahore City</p>
                    </div>

                    {/* Order Info */}
                    <div className="text-sm text-gray-700">
                        <p><span className="font-semibold">Order:</span> Ticket - 15:29</p>
                        <p><span className="font-semibold">Employee:</span> Ali</p>
                    </div>

                    {/* Customer Info */}
                    <div className="bg-gray-50 border border-gray-300 rounded-md p-2">
                        <h1 className="text-lg font-semibold">{`M.huzaifa ikhlaq`}</h1>
                        <p className="text-gray-700">Terrace outside</p>
                    </div>

                    {/* Items List */}
                    <div className="divide-y divide-gray-300">
                        {cartItems.map(({ product, quantity }) => (
                            <div key={product.id} className="flex justify-between py-2">
                                <div>
                                    <h2 className="font-medium text-gray-900">{product.title}</h2>
                                    <p className="text-sm text-gray-600">{quantity} × ${product.price}</p>
                                </div>
                                <div className="font-medium text-gray-900">
                                    ${(product.price * quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Totals */}
                    <div className="border-t border-gray-300 pt-3 space-y-1 text-gray-900">
                        <div className="flex justify-between text-lg font-medium">
                            <span>Total Items</span>
                            <span>{totalQuantity}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center text-xs text-gray-500 border-t border-gray-300 pt-2">
                        <p>Thank you for shopping with us!</p>
                        <p>www.ShopStyle.com</p>
                    </div>
                </div>
            </div>
        </div>

    );
}

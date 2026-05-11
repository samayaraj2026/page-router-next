'use client'
import Link from "next/link";
import useCartStore from "@/store/useCartStore";

export default function ProductCard({ product }) {
    const addItem = useCartStore((state) => state.addItem)
    const decreaseItem = useCartStore((state)=>state.decreaseItem)
    const cart = useCartStore((state) => state.cart)

    const cartItem = cart.find(item => item.id === product.id)
    const quantity = cartItem ? cartItem.quantity : 0;

    return (
        <div className="flex-1 min-w-[250px] max-w-sm">
            <div className="bg-white h-[400px] p-6 rounded-2xl border-2 border-gray-400 shadow-sm hover:shadow-lg transition-shadow duration-300 ease-in-out">
                <img src={product?.thumbnail} alt="" width={200} className="flex justify-center" />
                <p className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    <strong>Product Name:</strong> {product?.title}
                </p>
                <p className="text-lg font-bold text-gray-700 mt-2">
                    <strong>Product Price: $</strong>{product?.price}
                </p>
                <div className="flex gap-5">
                    <Link href={`/product/${product.id}`} className="block group">
                        <button className="text-sm text-white font-semibold mt-4 bg-green-500 w-[130px] p-1 px-2 rounded-lg cursor-pointer">View Product →</button>
                    </Link>
                    <div>
                        {quantity === 0 ? (
                            <button
                                onClick={() => addItem(product)}
                                className="text-sm text-white font-semibold mt-4 bg-yellow-500 w-[130px] p-1 px-2 rounded-lg cursor-pointer"
                            >
                                Add to Cart
                            </button>
                        ) : (
                            <div className="flex items-center justify-between text-sm font-semibold bg-gray-100 w-[130px] p-1 rounded-lg border border-gray-200 mt-3">
                                <button
                                    onClick={() => decreaseItem(product.id)}
                                    className="bg-white text-orange-500 px-3 py-1 rounded-md shadow"
                                >
                                    -
                                </button>
                                <span className="text-gray-800">{quantity}</span>
                                <button
                                    onClick={() => addItem(product)}
                                    className="bg-white text-orange-500 px-3 py-1 rounded-md shadow"
                                >
                                    +
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

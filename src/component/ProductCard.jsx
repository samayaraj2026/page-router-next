import Link from "next/link";

export default function ProductCard({ product }) {
    return (
        <div className="flex-1 min-w-[250px] max-w-sm">
            <div className="bg-white p-6 rounded-2xl border-2 border-gray-400 shadow-sm hover:shadow-lg transition-shadow duration-300 ease-in-out">
                <img src={product.thumbnail} alt="" width={200} className="flex justify-center"/>
                <p className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    <strong>Product Name:</strong> {product.title}
                </p>
                <p className="text-lg font-bold text-gray-700 mt-2">
                    <strong>Product Price: $</strong>{product.price}
                </p>
                <Link href={`/product/${product.id}`} className="block group">
                    <button className="text-sm text-white font-semibold mt-4 bg-cyan-500 w-[130px] p-1 px-2 rounded-lg cursor-pointer">View Product →</button>
                </Link>
            </div>
        </div>
    );
}

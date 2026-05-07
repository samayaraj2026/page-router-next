import ProductCard from "@/component/ProductCard"
import { products } from "@/data/data";

export default function Productlist() {
    return (
        <div className="p-4">
            <h1 className="text-center font-semibold text-2xl mt-5 mb-6">
                Product list
            </h1>

            <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>


        </div>
    );
}

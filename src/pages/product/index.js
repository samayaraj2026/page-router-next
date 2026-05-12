import ProductCard from "@/component/ProductCard"
import Error from "../_error";

export async function getServerSideProps() {
    try {
        const res = await fetch("http://localhost:3000/api/product");

        if (!res.ok) {
            return { props: { errorcode: res.status } };
        }

        const data = await res.json();
        return {
            props: { products: data.products || [] }
        };
    } 
    catch (error) {
        console.error("Fetch error:", error.message);

        return { props: { errorcode: 500 } };
    }
}


export default function Productlist({products, errorcode}) {
    if(errorcode){
        return <Error statusCode={errorcode}/>
    }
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

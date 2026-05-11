import BackButton from "@/component/BackButton";
import ReactStars from "react-stars";

export async function getServerSideProps(context) {
    const { id } = context.params
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await res.json();

    return {
        props: {
            product: data
        }
    }
}

export default function Productlist({ product }) {

    console.log("products==>", product);


    return (
        <>
            <BackButton />
            <div className="flex justify-center">
                <div className="flex border-2 rounded-xl px-5 py-5 shadow-lg">

                    <img src={product?.thumbnail} width={200} alt={product?.brand} />
                    <div className="w-[500px]">
                        <h1><strong>Product detail:</strong></h1>
                        <h2><strong>Product ID : </strong>{product?.id}</h2>
                        <p><strong>Name:</strong> {product?.title}</p>
                        <p><strong>Price: </strong>{product?.price}</p>
                        <ReactStars
                            count={5}
                            value={product?.rating}
                            size={24}
                            color2={'#ffd700'}
                            edit={false}
                        />
                        <p><strong>Description:</strong> {product?.description}</p>
                    </div>
                </div>
            </div>
        </>
    )
}


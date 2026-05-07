'use client';
import { useRouter } from "next/router";
import BackButton from "@/component/BackButton";
import { products } from "@/data/data";

export default function Productlist() {
    const router = useRouter()
    const { id } = router.query
    const product = products.find((item) => item.id === Number(id))

    return (
        <>
            <BackButton />
            <div className="flex justify-center">
                <div className="flex border-2 rounded-xl px-5 py-5 shadow-lg">
                    <img src={product?.img} width={200} />
                    <div className="w-[500px]">
                        <h1><strong>Product detail:</strong></h1>
                        <h2><strong>Product ID : </strong>{id}</h2>
                        <p><strong>Name:</strong> {product?.name}</p>
                        <p><strong>Price: </strong>{product?.price}</p>
                        <p><strong>Description:</strong> {product?.desc}</p>

                    </div>
                </div>
            </div>
        </>
    )
}


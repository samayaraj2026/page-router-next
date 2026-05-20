import BackButton from "../../component/BackButton";
import ReactStars from "react-stars";

export async function getServerSideProps(context) {
    const { id } = context.params
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await res.json();

    return {
        props: {
            product: data,
            id:id

        }
    }
}

export default function Productlist({ product,id }) {

    console.log("products==>", product);


    return (
        <>
            <BackButton />
            <div className="flex justify-center">
                <div className="flex border-2 rounded-xl px-5 py-5 shadow-lg">

                    <img src={product?.thumbnail} width={200} alt={product?.brand} />
                    <div className="w-[500px]">
                        <h1><strong>Product detail:</strong></h1>
                        <h2><strong>Product ID : </strong>{id}</h2>
                        <p><strong>Name:</strong> {product?.title}</p>
                        <p><strong>Price: </strong>{product?.price}</p>
                        <ReactStars
                            count={5}
                            value={product?.rating}
                            size={24}
                            color2={'#ffd700'}
                            edit={false}
                        />
                        <p><strong>shippingInformation</strong> {product?.shippingInformation}</p>
                        <p><strong>returnPolicy:</strong> {product?.returnPolicy}</p>
                        <p><strong>Description:</strong> {product?.description}</p>
                        <p> <strong>Tag:</strong>{product?.tags?.join(', ')} </p>
                        <p><strong>warrantyInformation:</strong> {product?.warrantyInformation}</p>
                        <p><strong>availabilityStatus:</strong> <span className='text-cyan-500 font-semibold'>{product?.availabilityStatus}</span></p>
                        <p><strong>discountPercentage:</strong>{product?.discountPercentage > 0 && (
                            <span style={{
                                backgroundColor: '#ff4d4f',
                                color: 'white',
                                padding: '4px 8px',
                                borderRadius: '16px',
                                fontSize: '0.85rem',
                                fontWeight: 'bold',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                marginTop: "8px",
                                marginLeft: "3px"
                            }}>
                                {product.discountPercentage}% OFF
                            </span>
                        )}
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}


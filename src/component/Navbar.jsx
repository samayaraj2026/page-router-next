import Link from "next/link"
import useCartStore from "@/store/useCartStore"

export default function Navbar() {

    const cart = useCartStore((state) => state.cart)

    return (
        <nav className="h-[50px] bg-red-400 flex justify-around items-center text-white font-semibold text-lg">
            <Link href="/"><h2 className="flex"><img src='/vercel.svg' width={30} height={30} className="mr-2" />Next-App</h2></Link>
            <Link href="/" className="border-b-2 border-transparent transition-colors duration-300 hover:border-white">Home</Link>
            <Link href="/about" className="border-b-2 border-transparent transition-colors duration-300 hover:border-white" >About</Link>
            <Link href="/product" className="border-b-2 border-transparent transition-colors duration-300 hover:border-white">Product</Link>
            <Link
                href="/cart"
                className="flex items-center gap-1 border-b-2 border-transparent transition-colors duration-300 hover:border-white bg-white px-2 rounded-xl"
            >
                <img src="/cart-icon.svg" width={30} alt="Cart" />
                <span className="text-black">Cart-({cart.length})</span>
            </Link>

        </nav>
    )
}
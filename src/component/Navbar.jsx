import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="h-[50px] bg-red-400 flex justify-around items-center text-white font-semibold text-lg">
            <h2 className="flex"><img src='/vercel.svg' width={30} height={30} className="mr-2" />Next-App</h2>
            <Link href="/" className="border-b-2 border-transparent transition-colors duration-300 hover:border-white">Home</Link>
            <Link href="/about" className="border-b-2 border-transparent transition-colors duration-300 hover:border-white" >About</Link>
            <Link href="/product" className="border-b-2 border-transparent transition-colors duration-300 hover:border-white">Product</Link>
        </nav>
    )
}
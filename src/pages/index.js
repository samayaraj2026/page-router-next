import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function Home() {
  return (
    <div className="h-screen mx-5 my-5">
      <div className="flex ">
        <div className="mx-auto mt-[100px]">
          <p className="text-2xl flex "><img src="/grip.png" width={30}/>Best Gadget & Fashion</p>
          <h1 className="text-7xl">30% Off <span className="text-orange-400">Summer Sale</span></h1>
          <h2 className="text-4xl font-bold">Promo Code</h2>
        </div>
        <div className="mx-auto mt-[100px]">
          <p className="w-[300px] text-lg">This year, our new summer collection will shelter you from the harsh elements of a world that.</p>
          <Link href="/product"><button className="cursor-pointer p-1 px-2 mt-5 bg-red-400 rounded-xl text-white">Shop now</button></Link>
        </div>
      </div>

      <div className="flex gap-10 mt-[50px]">
        <div className="w-[55%] h-[500px] ml-auto flex bg-[#fdf5ed] rounded-xl">
          <div className="mx-auto mt-5">
            <h1 className="text-5xl font-bold">Sequoia Inspiring <br /> Musico.</h1>
            <div className="flex gap-3 mt-3">
              <p className="mt-8"><span className="font-semibold text-3xl border-2 rounded-full px-3 py-3 mt-[10px]">01</span> <span className="text-xl font-semibold">------------------</span></p>
              <p><span className="text-xl font-semibold">Clear Sounds</span><br />
                <span> Making your dream music come true<br />
                  stay with Sequios Sounds!</span>
              </p>
            </div>
            <Link href="/product">
            <div className="flex mt-[100px] bg-lime-300 w-[190px] px-2 py-2 rounded-3xl font-semibold ">
              <button className="cursor-pointer">View All Products</button>
              <img src="/right-up.png" width={30} className="border-1 p-1 rounded-full ml-2" />
            </div>
            </Link>
            <div className="flex gap-4 mt-[50px] text-xl">
              <p>Follow Us on: </p>
              <span className="border-2 p-1 rounded-[100%] bg-white"><i className="fa fa-twitter"></i></span>
              <span className="border-2 p-1 rounded-[100%] bg-white"><i className="fa fa-instagram"></i></span>
              <span className="border-2 p-1 rounded-[100%] bg-white"><i className="fa fa-linkedin-square"></i></span>	
              <span className="border-2 p-1 rounded-[100%] bg-white">&#x266B;</span> 
            </div>
          </div>
          <div className="mx-auto">
            <img src="/headset.png" width={280} />
          </div>
        </div>
        <div className="w-[20%] h-[500px] mr-auto bg-gray-300 rounded-2xl">
          <img src="VR.jpg" className="rounded-tl-2xl rounded-tr-2xl"/>
          <p className="flex flex-col items-center">
            <span className="text-3xl">𝓛𝓲𝓰𝓱𝓽 𝓖𝓻𝓪𝔂 𝓢𝓾𝓻𝓯𝓪𝓬𝓮</span>
            <span className="text-2xl">𝓗𝓮𝓪𝓭𝓟𝓱𝓸𝓷𝓮</span>
            <span className="text-xl font-semibold">𝙱𝚘𝚘𝚜𝚝𝚎𝚍 𝚠𝚒𝚝𝚑 𝙶𝚕𝚊𝚜𝚜</span>
          </p>
        </div>
      </div>

    </div>
  );
}


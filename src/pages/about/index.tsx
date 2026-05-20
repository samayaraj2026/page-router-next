import Link from "next/link"
export default function About() {
    return (
        <>
            <section className="py-24 relative">
                <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
                    <div className="w-full justify-start items-center gap-8 grid lg:grid-cols-2 grid-cols-1">
                        <div className="w-full flex-col justify-start lg:items-start items-center gap-10 inline-flex">
                            <div className="w-full flex-col justify-start lg:items-start items-center gap-4 flex">
                                <h2 className="text-gray-900 text-4xl font-bold font-manrope leading-normal lg:text-start text-center">Building Stronger Communities through Collaboration and Empowerment</h2>
                                <p className="text-gray-500 text-base font-normal leading-relaxed lg:text-start text-center">Through collaborationperse perspectives and strengths are leveraged to create inclusive environments where everyone has the opportunity to thrive. This approach not only fosters personal growth and achievement but also strengthens the fabric of society.</p>
                            </div>
                            <Link href="/product">
                                <button className="sm:w-fit w-full px-3.5 py-2 bg-indigo-600 hover:bg-indigo-800 transition-all duration-700 ease-in-out rounded-lg shadow-[0px_1px_2px_0px_rgba(16,_24,_40,_0.05)] justify-center items-center flex cursor-pointer">
                                    <span className="px-1.5 text-white text-sm font-medium leading-6">View Products</span>
                                </button>
                            </Link>
                        </div>
                        <img className="lg:mx-0 mx-auto h-full rounded-3xl object-cover" src="/about-cart.jpg" width={500} alt="about Us image" />
                    </div>
                </div>
            </section>

            <div className="bg-gray-200 w-screen p-8 sm:p-16 dark:bg-gray-900">
                <div className="p-4 mb-4 text-lg text-center leading-tight first-letter:capitalize font-medium dark:text-gray-100">
                    <h3>hover through the cards to see margic</h3>
                </div>
                <div className="mx-auto w-fit grid grid-cols-1 lg:grid-cols-3 sm:grid-cols-2 gap-6">

                    <div className="relative group bg-gray-200 h-[400px] shadow-lg rounded-2xl overflow-hidden">
                        <img className="w-full h-full group-hover:h-64 object-cover rounded-2xl transition-all delay-150 duration-300 ease" src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/f014625e-1a1d-4944-8395-46a07841a794/JORDAN+SPIZIKE+LOW.png" />
                        <div className="bg-gray-100 w-full h-40 absolute left-0 bottom-0 -mb-44 group-hover:mb-0 rounded-b-2xl transition-all delay-150 duration-300 ease dark:bg-gray-700">
                            <div className="p-6">
                                <div className="capitalize flex items-center justify-between gap-4">
                                    <div>
                                        <h2 className="text-red-600 text-lg font-bold">jordan spizike low</h2>
                                        <p className="dark:text-gray-100">men's shoes</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold dark:text-gray-100">$160</p>
                                    </div>
                                </div>
                                <div className="block mt-4">
                                    <div className="absolute bottom-2 left-5">
                                        <Link href="/product">
                                            <button className="bg-red-600 text-gray-100 font-medium py-2.5 px-4 rounded-xl opacity-90 hover:opacity-100">View Product</button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative group bg-gray-200 h-[400px] shadow-lg rounded-2xl overflow-hidden">
                        <img className="w-full h-full group-hover:h-64 object-cover rounded-2xl transition-all delay-150 duration-300 ease" src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/362cced6-125a-4354-a6e0-f56e747ce4d6/AIR+JORDAN+6+RETRO.png" />
                        <div className="bg-gray-100 dark:bg-gray-700 w-full h-40 absolute left-0 bottom-0 -mb-44 group-hover:mb-0 rounded-b-2xl transition-all delay-150 duration-300 ease">
                            <div className="p-6">
                                <div className="capitalize flex items-center justify-between gap-4">
                                    <div>
                                        <h2 className="text-red-600 text-lg font-bold">Air Jordan 6 Retro</h2>
                                        <p className="dark:text-gray-100">men's shoes</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold dark:text-gray-100">$200</p>
                                    </div>
                                </div>
                                <div className="block mt-4">
                                    <div className="absolute bottom-2 left-5">
                                        <Link href="/product">
                                            <button className="bg-red-600 text-gray-100 font-medium py-2.5 px-4 rounded-xl opacity-90 hover:opacity-100">View Product</button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative group bg-gray-200 h-[400px] shadow-lg rounded-2xl overflow-hidden">
                        <img className="w-full h-full group-hover:h-64 object-cover rounded-2xl transition-all delay-150 duration-300 ease" src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/77c98012-1e1a-4d57-8a69-162af8874e58/JORDAN+MVP.png" />
                        <div className="bg-gray-100 dark:bg-gray-700 w-full h-40 absolute left-0 bottom-0 -mb-44 group-hover:mb-0 rounded-b-2xl transition-all delay-150 duration-300 ease">
                            <div className="p-6">
                                <div className="capitalize flex items-center justify-between gap-4">
                                    <div>
                                        <h2 className="text-red-600 text-lg font-bold">Jumpman MVP</h2>
                                        <p className="dark:text-gray-100">men's shoes</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold dark:text-gray-100">$165</p>
                                    </div>
                                </div>
                                <div className="block mt-4">
                                    <div className="absolute bottom-2 left-5">
                                        <Link href="/product">
                                            <button className="bg-red-600 text-gray-100 font-medium py-2.5 px-4 rounded-xl opacity-90 hover:opacity-100">View Product</button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
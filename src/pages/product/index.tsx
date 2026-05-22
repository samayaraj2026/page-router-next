import ProductCard from '../../component/ProductCard';
import Error from 'next/error';
import { useState, useEffect, useMemo } from 'react';
import { Product } from '../../types';
import SearchBar from '../../component/SearchBar';
import Filter from '../../component/Filter';
import Pagination from '../../component/Pagination';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Head from 'next/head';

async function getProducts(): Promise<Product[]> {
    const res = await fetch('/api/product');
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return data.products;
}

export async function getServerSideProps() {
    try {

        const res = await fetch('http://localhost:3000/api/product');
        if (!res.ok) {
            return { props: { errorcode: res.status } };
        }
        const data = await res.json();
        return { props: { products: data.products } };
    } catch (error) {
        console.error('Fetch error:', error);
        return { props: { errorcode: 500 } };
    }
}

interface ProductListProps {
    products: Product[];
    errorcode: number | null;
}

export default function Productlist({ products: initialProducts, errorcode }: ProductListProps): React.ReactElement {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [products] = useState<Product[]>(initialProducts || []);
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
    const [maxprice, setMaxprice] = useState<number>(Number(searchParams.get('price')) || 3000);
    const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
    const [currentPage, setCurrentPage] = useState<number>(Number(searchParams.get('page')) || 1);
    const [itemsPerPage] = useState<number>(8);


    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());

        if (selectedCategory !== 'all') params.set('category', selectedCategory);
        else params.delete('category');

        if (maxprice !== 3000) params.set('price', maxprice.toString());
        else params.delete('price');

        if (searchQuery) params.set('search', searchQuery);
        else params.delete('search');

        if (currentPage !== 1) params.set('page', currentPage.toString());
        else params.delete('page');

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, [selectedCategory, maxprice, searchQuery, currentPage, pathname, router]);

    useEffect(() => {
        if (initialProducts) {
            const uniqueCategories = Array.from(new Set(initialProducts.map((p) => p.category)));
            setCategories(uniqueCategories);
            setLoading(false);
        }
    }, [initialProducts]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const query = searchQuery.toLowerCase();
            const matchesSearch = product.title?.toLowerCase().includes(query) || product.brand?.toLowerCase().includes(query);
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchesPrice = product.price <= maxprice;

            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, searchQuery, selectedCategory, maxprice]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory, maxprice]);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, currentPage, itemsPerPage]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-64 py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
                <p className="ml-4 text-lg font-medium text-gray-600">Loading Products…</p>
            </div>
        );
    }

    if (errorcode) {
        return <Error statusCode={errorcode} />;
    }

    return (
        <>
            <Head>
                <title>Shop Our Latest Collection | Your Store Name</title>
                <meta name="description" content="Browse our wide selection of premium products at the best prices." />
                <meta property="og:title" content="Shop Our Latest Collection" />
                <meta property="og:type" content="website" />
            </Head>
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-center font-bold text-2xl sm:text-3xl mb-8 text-gray-900">
                    Our Products
                </h1>

                <SearchBar value={searchQuery} onChange={setSearchQuery} />

                <Filter
                    categories={categories}
                    value={maxprice}
                    setCategories={setSelectedCategory}
                    setMaxprice={setMaxprice}
                />

                {filteredProducts.length === 0 && (
                    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-4">
                        <p className="text-gray-500 text-lg md:text-xl font-medium mb-4">
                            Product Not Found...
                        </p>
                        <img
                            src="/no-found.jpg"
                            alt="No results found"
                            className="w-full rounded-full max-w-xs md:max-w-sm lg:max-w-md h-auto object-contain"
                        />
                    </div>
                )}

                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                    {paginatedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length > itemsPerPage && (
                    <div className="mt-8">
                        <Pagination
                            totalItems={filteredProducts.length}
                            itemsPerPage={itemsPerPage}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                        />
                    </div>
                )}
            </div>
        </>
    );
}

import "../styles/globals.css"
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { SessionProvider } from "next-auth/react";


export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleStart = () => setLoading(true);
    const handleComplete = () => setLoading(false);

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <SessionProvider>
        <Navbar />
        <main style={{ flex: 1 }}>
          {loading && <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <p className="ml-4 text-lg font-medium">Loading Products...</p>
          </div>}
          <Component {...pageProps} />
        </main>
        <Footer />
      </SessionProvider>
    </div>

  )
}

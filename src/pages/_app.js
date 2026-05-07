import "@/styles/globals.css";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

export default function App({ Component, pageProps }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>

  )
}

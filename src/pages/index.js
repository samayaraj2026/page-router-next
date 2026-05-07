import { Geist, Geist_Mono } from "next/font/google";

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
    <>
      <div className="font-semibold text-3xl mt-10 flex justify-center">
        <h1>Welcome to Home Page...This is Page - router</h1>

      </div>
    </>
  );
}

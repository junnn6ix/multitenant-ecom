import { Space_Grotesk } from "next/font/google";
import Link from "next/link";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-space-grotesk",
});

const Footer = () => {
  return (
    <footer className="w-screen bg-black text-white pt-6 pb-12">
      <div className="mx-auto w-[90vw] flex flex-wrap flex-col lg:flex-row justify-between">
        <div className="flex flex-col gap-4 w-[40%]">
          <Link
            href="/"
            className={`${spaceGrotesk.className} text-xl lg:text-2xl flex items-center tracking-tight`}>
            .eNearby
          </Link>

          <span className="text-sm text-white/70">
            &copy;2025 eNearby ecomms. All rights reserved.
          </span>
        </div>

        {/* <div className="flex justify-between w-[100%] md:w-[50%] mr-12">
          <div className="flex flex-col gap-4 text-xl">
            <h2 className="font-bold">Links</h2>
            <div className="flex flex-col gap-2 text-lg">
              <Link href="/">Home</Link>
              <Link href="/">About</Link>
              <Link href="/">Contact</Link>
              <Link href="/">Support</Link>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-xl">
            <h2 className="font-bold">Links</h2>
            <div className="flex flex-col gap-2 text-lg">
              <Link href="/">Terms & Conditions</Link>
              <Link href="/">Seller Agreements</Link>
              <Link href="/">Pricing</Link>
              <Link href="/">License Agreement</Link>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-xl">
            <h2 className="font-bold">Links</h2>
            <div className="flex flex-col gap-2 text-lg">
              <Link href="/">Terms & Conditions</Link>
              <Link href="/">Seller Agreements</Link>
              <Link href="/">Pricing</Link>
              <Link href="/">License Agreement</Link>
            </div>
          </div>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;

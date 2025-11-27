import Link from "next/link";
import { Button } from "../ui/button";

export default function HeroSection() {
  return (
    <div
      className="w-full h-screen flex items-start justify-center"
      style={{
        backgroundImage: 'url("/hero_iphone_17_pro__bknyzxfk2agi_large.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div>
        <h1 className="text-white text-5xl  font-bold mb-4 text-center  pt-10 md:pt-20">
          iPhone 17 Pro
        </h1>
        <p className="text-white text-lg md:text-2xl text-center">
          All out Pro.
        </p>
        <div className="flex justify-center mt-3 gap-4">
          <Link href="#">
            <Button className="bg-secondary! rounded-2xl text-base">
              Learn more
            </Button>
          </Link>
          <Link href="#">
            <Button className="bg-transparent rounded-2xl border-secondary border text-secondary">
              Buy
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Button } from "../ui/button";

export default function AirSection() {
  return (
    <div
      className="w-full h-[450px] md:h-[600px] flex items-start justify-center"
      style={{
        backgroundImage: 'url("/hero_iphone_air__0gxyavihpiqu_large_2x.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div>
        <h1 className="text-sf text-5xl  font-bold mb-4 text-center pt-10  pt-10 md:pt-20">
          iPhone Air
        </h1>
        <p className="text-sf w-[55%] mx-auto text-lg md:text-2xl text-center">
          The thinnest iPhone ever. With the power of pro inside.
        </p>
        <div className="flex justify-center mt-3 gap-4">
          <Link href="#">
            <Button className="bg-secondary! rounded-2xl text-base">
              Learn more
            </Button>
          </Link>
          <Link href="#">
            <Button className="bg-transparent! rounded-2xl border-secondary border text-secondary text-base">
              Buy
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

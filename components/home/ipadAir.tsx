import Link from "next/link";
import { Button } from "../ui/button";

export default function IpadAirSection() {
  return (
    <div
      className="w-full h-[450px] md:h-[600px] flex items-start justify-center my-4"
      style={{
        backgroundImage: 'url("/hero_ipad_air_avail__c34ycq52exg2_large.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div>
        <h1 className="text-sf text-5xl  font-bold mb-4 text-center  pt-10 md:pt-20">
          iPad air
        </h1>
        <p className="text-sf text-lg md:text-2xl text-center">
          Now supercharged by the M3 chip.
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

import Link from "next/link";
import { Button } from "../ui/button";

export default function IpadBroSection() {
  return (
    <div className="sm:flex flex-col-2 items-center justify-center gap-4">
      <div
        className="w-full h-[450px] md:h-[600px] flex items-start justify-center mb-4"
        style={{
          backgroundImage: 'url("/promo_ipad_pro__c529dk533k4m_large.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h2 className="text-white text-4xl  font-bold mb-4 text-center  pt-10 md:pt-20">
            iPad Pro
          </h2>
          <p className="text-white w-[70%] mx-auto text-md md:text-2xl text-center">
            Advanced Al performance And game-changing capabilities.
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
      <div
        className="w-full h-[450px] md:h-[600px] flex items-start justify-center mb-4"
        style={{
          backgroundImage:
            'url("/promo_macbook_pro_m5__gnwzdhijhm6a_large.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h2 className="text-white text-4xl  font-bold mb-4 text-center  pt-10 md:pt-20">
            MacBook Pro 14"
          </h2>
          <p className="text-white text-md md:text-2xl text-center">
            Supercharged by M5.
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
    </div>
  );
}

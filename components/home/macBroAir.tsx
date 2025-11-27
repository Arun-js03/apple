import Link from "next/link";
import { Button } from "../ui/button";

export default function MacBroAir() {
  return (
    <div className="sm:flex flex-col-2 items-center justify-center gap-4">
      <div
        className="w-full h-[450px] md:h-[600px] flex items-start justify-center mb-4"
        style={{
          backgroundImage: 'url("/promo_macbook_air__fqowrtnxewqe_large.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h1 className="text-sf text-4xl  font-bold mb-4 text-center  pt-10 md:pt-20">
            MacBook Air
          </h1>
          <p className="text-sf w-[70%] mx-auto text-md md:text-xl text-center">
            Sky blue colour. Sky high performance with M4.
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
            'url("/promo_iphone_tradein__bugw15ka691e_large.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h1 className="text-sf text-4xl  font-bold mb-4 text-center  pt-10 md:pt-20">
            Trade In
          </h1>
          <p className="text-sf text-md md:text-xl text-center">
            Upgrade and save. It's that easy.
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

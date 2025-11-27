import Link from "next/link";
import { Button } from "../ui/button";

export default function AirPodsSection() {
  return (
    <div className="md:flex flex-col-2 items-center justify-center gap-4">
      <div
        className="w-full h-[450px] md:h-[600px] flex items-start justify-center mb-4"
        style={{
          backgroundImage: 'url("/promo_airpodspro_3__f6xmza7bglei_large.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h1 className="text-sf text-4xl  font-bold mb-4 text-center pt-10 md:pt-20 pt-10 md:pt-20">
            AirPods Pro 3
          </h1>
          <p className="text-sf w-[70%] mx-auto text-md md:text-2xl text-center">
            The world's best in-ear Active Noise Cancellation.'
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
            'url("/promo_apple_watch_series_11__b63hxviqvonm_large.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h1 className="text-sf text-4xl  font-bold mb-4 text-center  pt-10 md:pt-20">
            WATCH SERIES 11
          </h1>
          <p className="text-sf text-md md:text-2xl text-center">
            The ultimate watch for a healthy life.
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

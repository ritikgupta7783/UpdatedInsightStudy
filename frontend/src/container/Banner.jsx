import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { BannerLogo } from "./bannerlogo";

const AutoScrollBanner = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000, // Auto-scroll every 3 seconds
    cssEase: "linear",
  };

  return (
    <div className="overflow-hidden">
      {/* <Slider {...settings}>
        <div>

          <img src="./banner2.jpg" alt="banner" className="w-full h-96 object-cover " />

        </div>
        <div >
          <img src="./Banner3.jpg" alt="banner" className="w-full h-96 object-cover " />
        </div>
        <div >
          <img src="./Banner1.jpg" alt="banner" className="w-full h-96 object-cover " />
        </div>
      </Slider> */}
      <div class="bg-surface-soft w-full h-36 md:h-60 flex items-center justify-center relative overflow-hidden">
            <BannerLogo />
      </div>
{/* 
      <div>

        <img src="./insightbaneer2.png" alt="banner" className="w-full h-96  object-cover " />

      </div> */}

    </div>
  );
};

export default AutoScrollBanner;

import Slider from "react-slick"
import image1 from '../assets/client-logo-1.png'
import image2 from '../assets/client-logo-2.png'
import image3 from '../assets/client-logo-3.png'
import image4 from '../assets/client-logo-4.png'
import './ProfileDescSlider.css'

export default function ProfileDescSlider() {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay : true,
    autoplaySpeed : 2000,
    responsive : [
        {
            breakpoint : 900,
            settings : {
                slidesToShow: 4,
            }
        },
        {
            breakpoint : 700,
            settings : {
                slidesToShow: 2,
            }
        }
    ]
  };
  return (
    <div className="profile-slider">
        <div className="profile-slider-container">
            <div className="profile-slider-container-content">
                <Slider {...settings}>
                    <div>
                        <img src={image1} alt="jffndbfs" />
                    </div>
                    <div>
                        <img src={image2} alt="jffndbfs" />
                    </div>
                    <div>
                        <img src={image3} alt="jffndbfs" />
                    </div>
                    <div>
                        <img src={image4} alt="jffndbfs" />
                    </div>
                    <div>
                        <img src={image1} alt="jffndbfs" />
                    </div>
                    <div>
                        <img src={image2} alt="jffndbfs" />
                    </div>
                </Slider>
            </div>
        </div>
    </div>
  );
}

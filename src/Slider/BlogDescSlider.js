import Slider from "react-slick";
import { NavLink } from 'react-router-dom'
import image1 from '../assets/blog-img-1.png'
import image2 from '../assets/blog-img-2.png'
import image3 from '../assets/blog-img-3.png'
import image4 from '../assets/blog-img-4.png'
import image5 from '../assets/blog-img-5.png'
import image6 from '../assets/blog-img-6.png'
import image7 from '../assets/blog-img-7.png'
import image8 from '../assets/blog-img-8.png'
import './BlogDescSlider.css'
import { useTheme } from "../Hooks/useTheme";

export default function ProfileDescSlider(props) {
    var settings = {
        arrows: false,
        speed: 500,
        autoplay: false,
        rows: 2,
        slidesPerRow: 2,
        className: "center",
        infinite: true,
        slidesToShow: 1,
        responsive: [
            {
                breakpoint: 700,
                settings: {
                    rows: 1,
                    slidesPerRow: 2,
                }
            }
        ]
    };

    const { mode } = useTheme()

    return (
        <div className={`blog-slider ${mode}`}>
            <div className="blog-slider-container">
                <div className="blog-slider-container-content">
                    <Slider {...settings}>
                        <div onClick={props.showEventMoudal1} className="blog-slider-container-content-items">
                            <img src={image1} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> learn</NavLink>
                            </p>
                            <h3>
                                <NavLink>How to Own Your Audience by Creating an Email List.</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal2} className="blog-slider-container-content-items">
                            <img src={image2} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> Education</NavLink>
                            </p>
                            <h3>
                                <NavLink>Everything You Need to Know About Web Accessibility.</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal3} className="blog-slider-container-content-items">
                            <img src={image3} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> skill</NavLink>
                            </p>
                            <h3>
                                <NavLink>Some Tips to change Turn your life into Coding</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal4} className="blog-slider-container-content-items">
                            <img src={image4} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> learn</NavLink>
                            </p>
                            <h3>
                                <NavLink>How to Grow Your Coding Skill for 2024</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal5} className="blog-slider-container-content-items">
                            <img src={image5} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> information</NavLink>
                            </p>
                            <h3>
                                <NavLink>Best Freelance Client Management Softwares</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal6} className="blog-slider-container-content-items">
                            <img src={image6} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> travel</NavLink>
                            </p>
                            <h3>
                                <NavLink>Best Travel & Toursim Location fo Refresh your Mind</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal7} className="blog-slider-container-content-items">
                            <img src={image7} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> learn</NavLink>
                            </p>
                            <h3>
                                <NavLink>the window know to say beside you</NavLink>
                            </h3>
                        </div>
                        <div onClick={props.showEventMoudal8} className="blog-slider-container-content-items">
                            <img src={image8} alt="" />
                            <p>
                                September 12, 2023 0 .
                                <NavLink> webdesign</NavLink>
                            </p>
                            <h3>
                                <NavLink>Top 10 Toolkits for Deep Learning in 2021.</NavLink>
                            </h3>
                        </div>
                    </Slider>
                </div>
            </div>
        </div>
    );
}


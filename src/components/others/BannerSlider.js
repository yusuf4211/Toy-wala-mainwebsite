import React from 'react';
import Slider from "react-slick";
import '../../style/others.scss';

const BannerSlider = (props) => {
    const {bannerData}=props;
   var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
    };
  
    return (
        <div className="banner-slider">
            <Slider {...settings}>
               {
                   bannerData && bannerData.length >0 &&  bannerData.map(banner=>{
                   
                    return(
                    <div className="text-center" onClick={banner.redirection_link}>
                        <img src={banner.image} alt="" className="img-fluid"  />
                        <div className="slider-content">
                             <h1 >{banner.name}</h1>
                            <p>{banner.description} <br /></p>
                            {/* <button><a href={banner.redirection_link}>Shop Now</a></button> */}
                        </div>
                     </div>
                    )
                    
                   })
               }
            </Slider>

        </div>

    )
}

export default BannerSlider

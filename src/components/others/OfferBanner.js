import React from 'react';
import '../../style/css/custom.css';

const OfferBanner = () => {
    return (
      <div className="section">
      <picture>
        <source media="(min-width: 650px)" srcSet={process.env.PUBLIC_URL+"/assets/images/offerBanner.png"} />
        <source media="(min-width: 465px)"  srcSet={process.env.PUBLIC_URL+"/assets/images/offerBanner.png"} />
        <img src="assets/images/offerBanner.png" alt="" className="img-fluid w-100" />
      </picture>
    </div>


    )
}

export default OfferBanner;

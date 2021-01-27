import React from 'react';
import '../../style/css/custom.css';

const Banner2 = () => {
    return (
      <div className="section">
      <picture>
        <source media="(min-width: 650px)" srcSet="assets/images/offer25.jpg" />
        <source media="(min-width: 465px)" srcSet="assets/images/offer25.jpg" />
        <img src="assets/images/offer25.jpg" alt="" className="img-fluid w-100" />
      </picture>
    </div>
    )
}

export default Banner2;

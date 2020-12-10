import React from 'react';
import '../../style/css/custom.css';

const Banner2 = () => {
    return (
       
      <section className="offer-card-banner pt-0">
      <div className="container-fluid">
        <div className="home-offer-banner-carousel   px-1">
          <div className="col-md-6 pb-3 mb-3 d-flex">
            <div className="card border-0">
              <img src="assets/images/offer-card1.png" alt="iamge" className="img-fluid w-100 h-100" />
            </div>
          </div>
          <div className="col-md-6 pb-3 mb-3 d-flex">
            <div className="card border-0">
              <img src="assets/images/offer-card2.png" alt="iamge" className="img-fluid w-100 h-100" />
            </div>
          </div>
          <div className="col-md-6 pb-3 mb-3 d-flex">
            <div className="card border-0">
              <img src="assets/images/offer-card3.png" alt="iamge" className="img-fluid w-100 h-100" />
            </div>
          </div>
          <div className="col-md-6 pb-3 mb-3 d-flex">
            <div className="card border-0">
              <img src="assets/images/offer-card4.png" alt="iamge" className="img-fluid w-100 h-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}

export default Banner2;

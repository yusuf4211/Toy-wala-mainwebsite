import React from 'react';
import '../../style/css/custom.css';

const OfferBanner = () => {
    return (
        <section className="offer-banner pt-0">
        <div className="container">
          <div className="row box">
            <div className="col-lg-6 d-flex justify-content-md-center justify-content-between box-1">
              <div className="align-self-end text-right col-3 box-content">
                <small className="text-warning">100%</small>
                <a href="abcd" className="h6 text-warning mb-0 d-block">Natural</a>
                <small className="text-success">Hand picked
                  <div>fruits</div></small>
              </div>
              <div className="box-img">
                <img src="assets/images/offer-banner1.png" alt="imge" className="img-fluid" />
                <div className="btn-shop">
                  <a href="abcd" className="btn btn-sm">Shop Now</a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 d-flex justify-content-md-center justify-content-between box-2">
              <div className="align-self-end text-right col-3 box-content">
                <a href="abcd" className="h6 text-warning mb-0 d-block">Fresh</a>
                <small className="text-success">Vegetables
                  <div>fruits</div></small>
              </div>
              <div className="box-img">
                <img src="assets/images/offer-banner2.png" alt="imge" className="img-fluid" />
                <div className="btn-shop">
                  <a href="abcd" className="btn btn-sm">Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



    )
}

export default OfferBanner;

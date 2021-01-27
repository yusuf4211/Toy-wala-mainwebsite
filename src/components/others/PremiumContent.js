import React from 'react';
import '../../style/css/custom.css';

const PremiumContent = () => {
    return (
        <div>
        <section className="premium-banner py-0">
          <div id="carouselExampleFade" className="carousel slide" data-ride="carousel">
            {/* <ol class="carousel-indicators">
            <li data-target="#carouselExampleFade" data-slide-to="0" class="active"></li>
            <li data-target="#carouselExampleFade" data-slide-to="1"></li>
            <li data-target="#carouselExampleFade" data-slide-to="2"></li>
          </ol> */}
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="container">
                  <div className="row">
                    <div className="col-md-6 d-flex align-items-center pt-5 mb-3">
                      <div className="col-xl-10 col-auto text-lg-left text-center mx-auto">
                        <img src="assets/images/icons/premium-diamond.png" alt="" />
                        <div className="mb-2">Join Arjoi Premimum at just</div>
                        <div className="h5 mb-3">
                          <span className="cross mr-1">Rs 500</span>
                          <span><span className="h2 font-weight-bold">Rs 300/</span> Year</span>
                        </div>
                        <a href="dsssssss#" className="btn btn-primary px-sm-5 px-4">Join Now</a>
                      </div>
                    </div>
                    <div className="col-md-6 d-flex align-items-end pt-5 ">
                      <div className="col-xl-10 mx-auto mt-lg-5">
                        <img src="assets/images/premium.png" alt="" className="img-fluid w-100" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <a class="carousel-control-prev" href="#carouselExampleFade" role="button" data-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="sr-only">Previous</span>
          </a>
          <a class="carousel-control-next" href="#carouselExampleFade" role="button" data-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="sr-only">Next</span>
          </a> */}
          </div> 
        </section>
        <section className="premium-features pt-0">
          <div className="container mb-5">
            <div className="row mx-0 custom-shadow">
              <div className="col-md-4 px-0">
                <div className="card border-0 text-center justicy-content-center">
                  <div className="icon mx-auto mb-2">
                    <img src="assets/images/icons/custom-fast-van.png" alt="" />
                  </div>
                  <p className="font-weight-medium mb-1">Free Delivery </p>
                  <p className="text-gray small col-lg-7 mx-auto">Free Home delivery for members</p>
                </div>
              </div>
              <div className="col-md-4 px-0">
                <div className="card border-0 text-center justicy-content-center">
                  <div className="icon mx-auto mb-2">
                    <img src="assets/images/icons/custom-hand-holding-rupees.png" alt="" />
                  </div>
                  <p className="font-weight-medium mb-1">Monthly Cashback</p>
                  <p className="text-gray small col-lg-8 mx-auto">Monthly Cashback on the
                    purchase of Rs. 1000</p>
                </div>
              </div>
              <div className="col-md-4 px-0">
                <div className="card border-0 text-center justicy-content-center">
                  <div className="icon mx-auto mb-2">
                    <img src="assets/images/icons/custom-crown.png" alt="" />
                  </div>
                  <p className="font-weight-medium mb-1">VIP Treatment</p>
                  <p className="text-gray small col-lg-7 mx-auto">Lorem Ipsum</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
}

export default PremiumContent;

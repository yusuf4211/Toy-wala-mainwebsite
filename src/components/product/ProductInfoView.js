import React   from 'react';


import '../../style/css/custom.css';

const ProductInfoView = () => {

    return (
      <div className="col-lg-8 p-lg-5 p-4">
      <div className="product-view-details">
        <h5 className="product-name" id="product-name">Disney Mickey &amp; Friends 6-Pin and Ball Set for Bowling</h5>
        <p className="text-gray">ByITC</p>
        <p className="text-gray">Product MRP: <span className="cross"><span> ₹</span>420</span></p>
        <p>Offer price:
          <span><span>₹</span>360</span> 
          <small>(you save ₹60) </small>
        </p>
        {/* <div>
                <p class="mb-2">Available Sizes</p>
                <div class="btn-group-toggle custom-radio-btn" data-toggle="buttons">
                  <label class="btn">
                    <input type="radio" name="options" id="option1" autocomplete="off" checked> 5 Kg
                  </label>
                  <label class="btn">
                    <input type="radio" name="options" id="option2" autocomplete="off"> 10 Kg
                  </label>
                </div>
              </div> */}
        <div className="pt-sm-5 pt-4 row mx-lg-0">
          <div className="col-lg-6 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-1 px-lg-0 mb-sm-4 mb-3">
            <a href="/" className="btn btn-block px-xl-5 btn-primary text-uppercase">Buy Now</a>
          </div>
          <div className="col-lg-6 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-3 px-lg-0 mb-sm-4 mb-3">
            <a href="/" className="btn btn-block px-xl-5 btn-outline-primary text-uppercase"><span className="fas fa-shopping-cart" /> Add to Cart</a>
          </div>
          <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3">
            <a href="/" className="btn btn-block px-xl-5 text-warning text-uppercase"><i className="ti-heart" /> Add to Wishlist</a>
          </div>
        </div>
      </div>
    </div>
    )
}

export default ProductInfoView

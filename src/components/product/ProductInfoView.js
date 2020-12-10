import React   from 'react';


import '../../style/css/custom.css';

const ProductInfoView = () => {

    return (
        <div className="col-lg-7 p-lg-5 p-4">
        <div className="product-view-details">
          <div className="d-inline-block">
            <h5 className="product-name" id="product-name">Aashirwaad Multi Millet Mix Aata</h5>
            <div className="d-flex justify-content-between align-items-center">
              <div className="text-secondary">ByITC</div>
              <div className="d-flex align-items-center">
                <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                <div className="product-small">Standard: 2hrs</div>
              </div>
            </div>
          </div>
          <div className="rating d-flex align-items-center py-2 mb-1">
            <span className="badge px-2 py-1">
              <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
            </span>
            <span className="small font-weight-medium ml-2">1,112 ratings &amp; Reviews</span>
          </div>
          <p className="text-secondary">Product MRP: <span className="cross"><span> ₹</span>420</span></p>
          <p>Offer price:
            <span><span>₹</span>360</span> 
            <small className="text-gray">(you save ₹60) </small>
          </p>
          <div>
            <p className="mb-2">Available Sizes</p>
            <div className="btn-group-toggle custom-radio-btn" data-toggle="buttons">
              <label className="btn px-2 mr-1">
                <input type="radio" name="options" id="option1" autoComplete="off" defaultChecked /> 5 Kg
              </label>
              <label className="btn px-2">
                <input type="radio" name="options" id="option2" autoComplete="off" /> 10 Kg
              </label>
            </div>
          </div>
          <div className="pt-sm-5 pt-4 row mx-lg-0">
            <div className="col-lg-6 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-1 px-lg-0 mb-sm-4 mb-3">
              <a href="saaaaaaaaaa#" className="btn btn-block px-xl-5 btn-primary text-uppercase">Buy Now</a>
            </div>
            <div className="col-lg-6 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-3 px-lg-0 mb-sm-4 mb-3">
              <a href="assssss#" className="btn btn-block px-xl-5 btn-outline-primary text-uppercase"><span className="fas fa-shopping-cart" /> Add to Cart</a>
            </div>
            <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3">
              <a href="assssssss#" className="btn btn-block px-xl-5 text-warning text-uppercase"><i className="ti-heart" /> Add to Wishlist</a>
            </div>
          </div>
        </div>
      </div>
    )
}

export default ProductInfoView

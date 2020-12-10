import React from 'react';

import '../../style/css/custom.css';
const ImageGallery = () => {
   
    return (
       
      <div className="col-lg-5 pt-3">
      <div className="product-item-show">
        <div className="card product product-simple">
          <div className="product-simple-top bg-lighter-primary shadow-none">
            <div className="product-item-view" id="product-item-view">
              <div>
                <div className="d-flex justify-content-end">
                  <button type="button" className="btn" data-toggle="modal" data-target="#product-item-show-modal">
                    <span className="sprite-icon icon-full-screen w-30p" />
                  </button>
                </div>
                <div className="img-holer">
                  <img src alt="" className="img-fluid w-100" />
                </div>
              </div>
            </div>
            <div className="product-item-images">
              <div className="product-item-images-holer">
                <img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid w-100" />
              </div>
              <div className="product-item-images-holer">
                <img src="assets/images/product/roasted-cashew.png" alt="" className="img-fluid w-100" />
              </div>
              <div className="product-item-images-holer">
                <img src="assets/images/product/roasted-cashews.png" alt="" className="img-fluid w-100" />
              </div>
              <div className="product-item-images-holer">
                <img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid w-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )
}

export default ImageGallery

import React from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'

// import '../style/scss/custom.scss'



const OrderHistory = () => {
    return (
      
      <div className={localStorage.getItem("ActiveAccount")==="myOrder" ? "tab-pane fade show active h-100" : "tab-pane fade h-100"} id="order-history" role="tabpanel" aria-labelledby="order-history-tab">
        <div className="h-100 d-none">
          <div className="text-center h-100 d-flex justify-content-center align-items-center">
            <div className="card-body">
              <h5 className="mb-4">You have not ordered any product</h5>
              <a href="/" type="button" className="btn btn-primary my-3">Order Now</a>
            </div>
          </div>
        </div>
        <div className="row mx-0 border">
          <div className="history-card col-sm-12 col-max-xs-6 col-max-xxs-12 px-0">
            <div className="card border-0 bg-none mx-auto">
              <div className="card-body">
                <div className="row justify-content-sm-between text-center">
                  <div className="col-xl-auto col-lg-6 col-md-3 font-weight-medium">
                    Wed, 01 Oct 2020
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span>Order ID:</span>
                    <span>22212234</span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span className="font-weight-bold">Rs. <span>900</span> <span className="text-gray">(10 items)</span></span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <div className="btn btn-group btn-drop p-0 ml-sm-3">
                      <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <span className="name">VIEW ITEMS</span>
                      </button>
                      <div className="dropdown-menu my-0">
                        <a className="dropdown-item" href="/">VIEW ITEMS 1</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 2</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 3</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 4</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="history-card col-sm-12 col-max-xs-6 col-max-xxs-12 px-0">
            <div className="card border-0 bg-none mx-auto">
              <div className="card-body">
                <div className="row justify-content-sm-between text-center">
                  <div className="col-xl-auto col-lg-6 col-md-3 font-weight-medium">
                    Wed, 01 Oct 2020
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span>Order ID:</span>
                    <span>22212234</span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span className="font-weight-bold">Rs. <span>900</span> <span className="text-gray">(10 items)</span></span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <div className="btn btn-group btn-drop p-0 ml-sm-3">
                      <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <span className="name">VIEW ITEMS</span>
                      </button>
                      <div className="dropdown-menu my-0">
                        <a className="dropdown-item" href="/">VIEW ITEMS 1</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 2</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 3</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 4</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="history-card col-sm-12 col-max-xs-6 col-max-xxs-12 px-0">
            <div className="card border-0 bg-none mx-auto">
              <div className="card-body">
                <div className="row justify-content-sm-between text-center">
                  <div className="col-xl-auto col-lg-6 col-md-3 font-weight-medium">
                    Wed, 01 Oct 2020
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span>Order ID:</span>
                    <span>22212234</span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span className="font-weight-bold">Rs. <span>900</span> <span className="text-gray">(10 items)</span></span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <div className="btn btn-group btn-drop p-0 ml-sm-3">
                      <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <span className="name">VIEW ITEMS</span>
                      </button>
                      <div className="dropdown-menu my-0">
                        <a className="dropdown-item" href="/">VIEW ITEMS 1</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 2</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 3</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 4</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="history-card col-sm-12 col-max-xs-6 col-max-xxs-12 px-0">
            <div className="card border-0 bg-none mx-auto">
              <div className="card-body">
                <div className="row justify-content-sm-between text-center">
                  <div className="col-xl-auto col-lg-6 col-md-3 font-weight-medium">
                    Wed, 01 Oct 2020
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span>Order ID:</span>
                    <span>22212234</span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <span className="font-weight-bold">Rs. <span>900</span> <span className="text-gray">(10 items)</span></span>
                  </div>
                  <div className="col-xl-auto col-lg-6 col-md-3">
                    <div className="btn btn-group btn-drop p-0 ml-sm-3">
                      <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <span className="name">VIEW ITEMS</span>
                      </button>
                      <div className="dropdown-menu my-0">
                        <a className="dropdown-item" href="/">VIEW ITEMS 1</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 2</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 3</a>
                        <a className="dropdown-item" href="/">VIEW ITEMS 4</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default OrderHistory;

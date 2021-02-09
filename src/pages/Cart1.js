import React,{useEffect} from 'react';
// import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'

import { useDispatch,useSelector } from 'react-redux';
import loadjs from 'loadjs';
import { useToasts } from "react-toast-notifications";

import {fetchcart,updatecart,deletecart} from '../actions/cart';

const Cart = () => {

  const { CARTITEMS,CARTDETAIL} = useSelector(state => state);
  console.log("rjha----->",CARTITEMS,CARTDETAIL)
  const { addToast } = useToasts();
  
  useEffect(() => {
  
    loadjs('/assets/js/jquery.min.js', function() {
    
  });
  });  
    const dispatch = useDispatch();
    useEffect(()=>{
    dispatch(fetchcart())
  },[dispatch])


    return (
        <div className="collapse sidebar-cart" id="sidebar-cart">
            <div className="sidebar-cart-content">
              <div className="d-flex align-items-center justify-content-between sidebar-cart-header">
                <div className="h5">
                  My Cart
                </div>
                <div>
                  <button className="close text-warning" type="button" data-toggle="collapse" data-target="#sidebar-cart" aria-expanded="false" aria-controls="sidebar-filter">
                    <span className="fas fa-times" />
                  </button>
                </div>
              </div>


              
              <div className="sidebar-cart-body d-flex align-items-center justify-content-center full-height">
                <div className="card text-center">
                  <div className="empty-cart-img">
                    <img src="assets/images/icons/empty-cart.png" alt="" className="img-cat" />                </div>
                  <div className="card-body">
                    <p className="text-gray">Empty Cart!</p>
                    <a href="categories.html" className="btn btn-primary mt-3">Start Shopping</a>
                  </div>
                </div>
              </div>
              <div className="sidebar-cart-body">
                <div className="card">
                  <div className="card-body p-0 position-relative">
                    <div className="custom-control custom-checkbox">
                      <input type="checkbox" className="custom-checkbox-input" id="smartbuy1" />
                      <label className="custom-checkbox-label text-dark" htmlFor="smartbuy1">Smart Buy</label>
                    </div>
                    <div className="text-gray small pl-4">( Your previous order will be added to the cart )</div>
                  </div>
                </div>
                <div className="card">          
                  <div className="text-dark h6">Items</div>
                </div>
                <div className="product-items">
                  <div className="card product">
                    <div className="row mx-0 align-items-center">
                      <div className="col-3 col-max-xxs-12 px-0 product-img">
                        <img src="assets/images/product/roasted-cashew.png" alt="" className="img-fluid" />
                      </div>
                      <div className="col col-max-xxs-12 flex-column justify-content-between pr-0">
                        <div className="text-dark small font-weight-medium">Roasted Cashew <span className="text-gray d-block text-uppercase">1kg</span></div>
                        <div className="d-flex align-items-center justify-content-between product-quantity">
                          <div className="d-flex align-items-center">
                            <div className="input-group add-minus-item">
                              <div className="input-group-prepend mr-1">
                                <button className="input-group-text minus-quantity">
                                  <i className="fas fa-minus" />
                                </button>
                              </div>
                              <input type="text" className="form-control quantity-number" defaultValue={1} />
                              <div className="input-group-append ml-1">
                                <button className="input-group-text add-quantity">
                                  <i className="fas fa-plus" />
                                </button>
                              </div>
                            </div>
                            <div className="px-2 text-gray actual-price ml-1">
                              <span>X ₹</span>
                              <span className="unit-price">450</span>
                            </div>
                          </div>
                          <div className="product-price">
                            <span>₹</span>
                            <span className="per-unit-price">450</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card product">
                    <div className="row mx-0 align-items-center">
                      <div className="col-3 col-max-xxs-12 px-0 product-img">
                        <img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" />
                      </div>
                      <div className="col col-max-xxs-12 flex-column justify-content-between pr-0">
                        <div className="text-dark small font-weight-medium">Aashirwad Atta<span className="text-gray d-block text-uppercase">1kg</span></div>
                        <div className="d-flex align-items-center justify-content-between product-quantity">
                          <div className="d-flex align-items-center">
                            <div className="input-group add-minus-item">
                              <div className="input-group-prepend mr-1">
                                <button className="input-group-text minus-quantity">
                                  <i className="fas fa-minus" />
                                </button>
                              </div>
                              <input type="text" className="form-control quantity-number" defaultValue={1} />
                              <div className="input-group-append ml-1">
                                <button className="input-group-text add-quantity">
                                  <i className="fas fa-plus" />
                                </button>
                              </div>
                            </div>
                            <div className="px-2 text-gray actual-price ml-1">
                              <span>X ₹</span>
                              <span className="unit-price">450</span>
                            </div>
                          </div>
                          <div className="product-price">
                            <span>₹</span>
                            <span className="per-unit-price">450</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="coupon-apply card">
                  <p className="text-dark h6 mt-2">Coupon</p>
                  <div className="input-group input-group-lg border rounded inputs mt-3 mb-1">
                    <input type="text" className="form-control bg-none" placeholder="Type Coupon Code"  aria-describedby="basic-addon1" />
                    <div className="input-group-append">
                      <button type className="input-group-text font-weight-medium bg-none text-warning save-details">Apply</button>
                      <button type className="input-group-text font-weight-medium bg-none text-warning edit-details">Change</button>
                    </div>
                  </div>
                </div>
                <div className="card pt-0 billing font-weight-medium">
                  <div className="row justify-content-between align-items-center">
                    <div className="col">Billing</div>
                    <div className="col-auto">
                      <div className="custom-control custom-checkbox">
                        <input type="checkbox" className="custom-checkbox-input" id="arjoi points" />
                        <label className="custom-checkbox-label text-dark" htmlFor="arjoi points">Use Arjoi Points</label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card py-2 billing-detail">
                  <div className="d-flex justify-content-between py-2">
                    <div>Sub Total</div>
                    <div><span>₹</span><span>450</span></div>
                  </div>
                  <div className="d-flex justify-content-between py-2">
                    <div>Delivery Charges</div>
                    <div><span>₹</span><span>0</span></div>
                  </div>
                  <div className="d-flex justify-content-between py-2">
                    <div>Discount</div>
                    <div><span>₹</span><span>50</span></div>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-top">
                    <div>Discount</div>
                    <div><span>₹</span><span>400</span></div>
                  </div>  
                </div>
                <div className="card mt-3"><a href="categories.html" className="btn btn-primary btn-block">Proceed to Pay <span>₹</span><span>450</span></a></div>
              </div>
            </div>
          </div>
    )
}

export default Cart;

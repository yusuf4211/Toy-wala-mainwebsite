import React, { useEffect, useState } from 'react';
import '../../style/css/plugins.css'
import '../../style/css/custom.css';
import '../../pages/LoginRegister'
import { Link,Redirect} from 'react-router-dom';
import{brandslug} from '../../actions/homepage'
import loadjs from 'loadjs';
import { useToasts } from 'react-toast-notifications';

import {  useDispatch } from "react-redux";

// import { useToasts } from 'react-toast-notifications';
import {searchproduct,title} from '../../actions/product'


const Header = () => {
  const { addToast } = useToasts();
  // const {
  //   VAL
  //   } = useSelector((state) => state);
  const dispatch=useDispatch()
  const [redirect, setRedirect] = useState(false);
 

  const [search, setSearch] = useState('');
  const search1 = () => {
    if (search.length < 3) {
      alert('Title Length should be greater than or equal to 3')
      // addToast('Title Length should be greater than or equal to 3', {
      //   appearance: 'warning',
      //   autoDismiss: true,
      // });
    } else {
      dispatch(title(search))
      dispatch(brandslug(null))

      dispatch(searchproduct(0,1000000));
      if(window.location.href.includes("store"))
      return 0
      setRedirect(true);

      // setRedirect(true);
    }
  };
    useEffect(()=>{
      
      loadjs('/assets/js/jquery.min.js', function() {
       
      
            loadjs('/assets/js/header.js', function() {
         
 
   })
   });
    },[])
    // const handleChange=(e)=>{
    //   console.log("rojam",e.target.value)
    //   if(parseInt(e.target.value)===0)
    //   {
    //     dispatch(latitude(28.4595))
    //     dispatch(longitude(77.0266))
    //     dispatch(value(0))
    //     dispatch(searchbylocation(28.4595,77.0266))
    //     if(window.location.href.includes("store"))
    //     return 0
    //     setRedirect(true)
    //   }
    //   if(parseInt(e.target.value)===1)
    //   {
    //     dispatch(latitude(28.5355))
    //     dispatch(longitude(77.3910))
    //     dispatch(value(1))
    //     dispatch(searchbylocation(28.5355,77.3910))
    //     if(window.location.href.includes("store"))
    //     return 0
    //     setRedirect(true)
    //   }
    // }
    if (redirect === true) {
      return <Redirect to={process.env.PUBLIC_URL + `/store`}/>
    }
   
    return (

      <header id="top-header" className="site-header"> 
      <nav className="navbar container navbar-expand-xl px-md-0 py-0 navbar-dark">
        <Link className="navbar-brand" to="/">
          <img src="/assets/images/logo_toyvala.png" alt="logo" class="logo toyvala-logo img-fluid"/>
          {/* <h4 className="mb-0 logo">LOGO</h4> */}
        </Link>
        <div className="nav-btns nav-item ml-auto col px-0 px-ms-3 d-flex align-items-center justify-content-end">
          {/* <div className="input-group col-lg-2 col-md-3 col px-0 d-none d-sm-flex">
            <div className="input-group-prepend bg-none">
              <label className="input-group-text bg-none border-0 text-white" htmlFor="inputGroupSelect01"><i className="fas fa-map-marker-alt" /></label>
            </div>
            <select value={VAL} onChange={handleChange} className="custom-select border-0  font-weight-medium" id="inputGroupSelect01">
            <option  selected>Select Location</option>
              <option value={0}>Gurugram</option>
                <option value={1}>Noida</option>
            </select>
          </div> */}
          <div className="col d-none d-md-block">
            <div className="input-group">
              <input type="search"
              onKeyPress={event => {
                if (event.key === 'Enter') {
                  if(search.length===1)
                  {
                    // dispatch(title(null))
                    // dispatch(searchproduct(0,1000000));

                  }
                  if(search.length<3)
                  {
                    alert('Title Length should be greater than or equal to 3')

                  }
                  else
                  {
                    dispatch(title(search))
      dispatch(brandslug(null))

      dispatch(searchproduct(0,1000000));
      if(window.location.href.includes("store"))
      return 0
      setRedirect(true);
  
                  }

                
                }
              }}        onChange={(e) => {
                if(e.target.value.length===1)
                {
                  // dispatch(title(null))
                  // dispatch(searchproduct(0,1000000));


                }
                setSearch(e.target.value)}}
              
              
               className="form-control border-0" placeholder="Search Products..." />
              <div className="input-group-append">
                <span  style={{cursor:"pointer"}}  onClick={() => search1()} className="input-group-text border-0 bg-white">
                  <i className="ti-search" />
                </span>
              </div>
            </div>
          </div>
          <a className="btn btn-search rounded-0 nav-link d-md-none" data-toggle="collapse" href="#searchdrop" aria-expanded="false" aria-controls="searchdrop">
            <span className><i className="ti-search" /></span>
          </a>



          <a class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-href="#signup">
            <span class="mr-1"><i class="fas fa-user"></i></span>
            <span class="name">Sign up</span>
          </a>
          <a class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-href="#login">
            <span class="sprite-icon icon-sigin-alt w-20p"></span>
            <span class="name">Login</span>
          </a>




          {/* <a class="btn text-dark btns rounded-0 nav-link signup-tab-open" data-backdrop="static" data-keyboard="false" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title"
           data-href="#signup">
            <span class="mr-1"><i class="fas fa-user"></i></span>
            <span class="name">Sign up</span>
          </a>

          <a class="btn text-dark btns rounded-0 nav-link d-flex align-items-center signup-tab-open" data-backdrop="static" data-keyboard="false" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title"
          data-href="#login">
            <span class="sprite-icon icon-sigin-alt w-20p"></span>
            <span class="name">Login</span>
          </a> */}


          {/* <div class="dropdown-menu my-0" id="my-account-dropdown">
          <a class="dropdown-item" id="my-account-drop-tab" data-toggle="pill" href="#my-account" role="tab" aria-controls="my-account" aria-selected="true">My Account</a>
          <a class="dropdown-item" id="order-history-drop-tab" data-toggle="pill" href="#order-history" role="tab" aria-controls="order-history" aria-selected="true">Order History</a>
          <a class="dropdown-item" id="my-address-drop-tab" data-toggle="pill" href="#my-address" role="tab" aria-controls="my-address" aria-selected="true">My Addresses</a>
          <a class="dropdown-item" href="#">Logout</a>
        </div> */}
          <Link  to="/wishlist" className="btn btns rounded-0 nav-link d-none d-sm-block">
            <span className="mr-1"><i className="fas fa-heart" /></span>
            <span className="name">Wishlist</span>
          </Link>
          <span 
          onClick={()=>{
                 addToast('Please Login', {
                  appearance: 'warning',
                  autoDismiss: true,
                });
            }}
          className="btn btns px-0 nav-link d-flex" data-toggle="collapse" href="#sidebar-cart" aria-expanded="false" aria-controls="sidebar-cart">
            <div className="btn-cart rounded">
              <span className="sprite-icon icon-shopping-cart-alt w-20p" />
            </div>
          </span>
          {/* CART START */}
          {/* <div className="collapse sidebar-cart" id="sidebar-cart">
            <div className="sidebar-cart-content">
              <div className="d-flex align-items-center justify-content-between sidebar-cart-header">
                <div className="h5">
                  My Cart
                </div>
                <div>
                  <button className="close text-warning" type="button" data-toggle="collapse" data-target="#sidebar-cart" aria-expanded="false" aria-controls="sidebar-filter">
                    <span className="ti-close" />
                  </button>
                </div>
              </div>
              <div className="sidebar-cart-body d-flex align-items-center justify-content-center full-height">
                <div className="card text-center">
                  <div className="empty-cart-icon mb-3">
                    <i className="fas fa-shopping-cart fa-7x" />
                  </div>
                  <div className="card-body">
                    <h5 className="card-title mb-3">Your Cart is Empty</h5>
                    <p>You haven’t added any toys item in your
                      cart yet!</p>
                    <a href="/" className="btn btn-primary mt-4">Browse Products</a>
                  </div>
                </div>
              </div>
              <div className="sidebar-cart-body">
                <div className="card">          
                  <div className="text-dark h6 mt-2">Items</div>
                </div>
                <div className="product-items">
                  <div className="card product">
                    <div className="row mx-0 align-items-center">
                      <div className="col-3 col-max-xxs-12 px-0 product-img">
                        <img src="assets/images/product/product1.jpg" alt="" className="img-fluid" />
                      </div>
                      <div className="col col-max-xxs-12 flex-column justify-content-between pr-0">
                        <div className="text-dark pt-3">Toys Name</div>
                        <div className="d-flex align-items-center justify-content-between py-2 product-quantity">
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
                        <img src="assets/images/product/product1.jpg" alt="" className="img-fluid" />
                      </div>
                      <div className="col col-max-xxs-12 flex-column justify-content-between pr-0">
                        <div className="text-dark pt-3">Toys Name</div>
                        <div className="d-flex align-items-center justify-content-between py-2 product-quantity">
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
                        <img src="assets/images/product/product1.jpg" alt="" className="img-fluid" />
                      </div>
                      <div className="col col-max-xxs-12 flex-column justify-content-between pr-0">
                        <div className="text-dark pt-3">Toys Name</div>
                        <div className="d-flex align-items-center justify-content-between py-2 product-quantity">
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
                  <div className="input-group input-group-lg inputs mt-3 mb-1">
                    <input type="text" className="form-control bg-none" placeholder="Type Coupon Code" aria-describedby="basic-addon1" />
                    <div className="input-group-append">
                      <button type className="input-group-text bg-none text-warning save-details">Apply</button>
                      <button type className="input-group-text bg-none text-warning edit-details" style={{display: 'none'}}>Change</button>
                    </div>
                  </div>
                </div>
                <div className="card pt-0 billing font-weight-medium">
                  Billing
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
                <div className="card mt-3"><a href className="btn btn-primary btn-block">Proceed to Pay <span>₹</span><span>450</span></a></div>
              </div>
            </div>
          </div> */}
          {/* CART CLOSED */}
          <div className="collapse fade" id="searchdrop">
            <a className="close p-4" data-toggle="collapse" href="#searchdrop" aria-expanded="false" aria-controls="searchdrop">
              <i className="fas fa-times" />
            </a>
            <div className="d-flex align-items-center h-100 w-100">
              <div className="card card-body rounded-0 p-0 border-0">
                <div className="col-md-10 col-11 align-self-center text-center">
                  <h3 className="main-heading text-uppercase text-center">What are you looking for?</h3>
                  <input type="text" className="form-control rounded-0 h-100 py-3 my-3" placeholder="ENTER YOUR SEARCH HERE"  aria-describedby="basic-addon1" />
                  <div className="text-center">
                    <button className="btn btn-primary rounded-0" type="button">Find</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> 
      </nav>
    </header>
    )
}

export default Header;

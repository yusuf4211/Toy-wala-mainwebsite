import React, { useEffect } from 'react'
import '../../style/css/custom.css';
import '../../pages/LoginRegister'





const Header = () => {
  

    useEffect(()=>{
      
    },[])
   
    return (

        <header id="top-header" className="site-header"> 
        <nav className="navbar container navbar-expand-xl px-md-0 py-0 navbar-dark">
          <a className="navbar-brand" href="index.html">
            {/* <img src="assets/images/logo.png" alt="logo" class="logo img-fluid"> */}
            <h4 className="mb-0">LOGO</h4>
          </a>
          <div className="nav-btns nav-item ml-auto col px-0 px-ms-3 d-flex align-items-center justify-content-end">
            <div className="input-group col-lg-2 col-md-3 col px-0 d-none d-sm-flex">
              <div className="input-group-prepend bg-none">
                <label className="input-group-text bg-none border-0 text-primary" htmlFor="inputGroupSelect01"><i className="fas fa-map-marker-alt" /></label>
              </div>
              <select className="custom-select border-0" id="inputGroupSelect01">
                <option selected>Gurgaon</option>
                <option value={1}>One</option>
                <option value={2}>Two</option>
                <option value={3}>Three</option>
              </select>
            </div>
            <div className="col d-none d-md-block">
              <div className="input-group">
                <input type="search" className="form-control border-0 bg-light-gray" placeholder="Search Products..." />
                <div className="input-group-append">
                  <span className="input-group-text border-0 bg-light-gray">
                    <i className="ti-search" />
                  </span>
                </div>
              </div>
            </div>
            <a className="btn btn-search rounded-0 nav-link d-md-none" data-toggle="collapse" href="#searchdrop" aria-expanded="false" aria-controls="searchdrop">
              <span className><i className="ti-search" /></span>
            </a>
            <a class="btn text-dark btns rounded-0 nav-link signup-tab-open" data-backdrop="static" data-keyboard="false" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title"
           data-href="#signup">
            <span class=""><i class="fas fa-user"></i></span>
            <span class="name">Sign up</span>
          </a>

          <a class="btn text-dark btns rounded-0 nav-link d-flex align-items-center signup-tab-open" data-backdrop="static" data-keyboard="false" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-href="#login">
            <span class="sprite-icon icon-sigin-alt w-20p"></span>
            <span class="name">Login</span>
          </a>
            {/* <div class="dropdown-menu my-0" id="my-account-dropdown">
            <a class="dropdown-item" href="#">Arjoi Premium</a>
            <a class="dropdown-item" id="my-account-drop-tab" data-toggle="pill" href="#my-account" role="tab" aria-controls="my-account" aria-selected="true">My Account</a>
            <a class="dropdown-item" id="order-history-drop-tab" data-toggle="pill" href="#order-history" role="tab" aria-controls="order-history" aria-selected="true">Order History</a>
            <a class="dropdown-item" id="my-wallet-drop-tab" data-toggle="pill" href="#my-wallet" role="tab" aria-controls="my-wallet" aria-selected="true">My Wallet</a>
            <a class="dropdown-item" id="my-address-drop-tab" data-toggle="pill" href="#my-address" role="tab" aria-controls="my-address" aria-selected="true">My Addresses</a>
            <a class="dropdown-item" href="#">Logout</a>
          </div> */}
                                   {/* eslint-disable-next-line */}
            <a className="btn btns rounded-0 nav-link d-none d-sm-block">
              <span className="mr-1"><i className="fas fa-heart" /></span>
              <span className="name">Wishlist</span>
            </a>
            <a className="btn btns px-0 nav-link d-flex" data-toggle="collapse" href="#sidebar-cart" aria-expanded="false" aria-controls="sidebar-cart">
              <div className="btn-cart rounded">
                <span className="sprite-icon icon-shopping-cart-alt w-20p" />
              </div>
            </a>
            {/* CART START */}
          
            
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

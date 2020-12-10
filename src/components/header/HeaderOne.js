import React, { useEffect, useState } from 'react'
import '../../style/css/custom.css';
import Cart from '../../pages/Cart'
import {logoutUser} from "../../actions/login"
import { useDispatch } from 'react-redux';


const Header = () => {
  const[fullname,setfullname]=useState("")
  const dispatch = useDispatch();
    useEffect(()=>{
      var userData=JSON.parse(localStorage.getItem("userData"))
      if(userData!==null)
      setfullname(userData.firstName+userData.lastName)
    },[])
   
    return (

      <header id="top-header" className="site-header custom-shadow"> 
        <nav className="navbar container navbar-expand-xl px-md-0 py-0 navbar-dark">
          <a className="navbar-brand" href="/">
            {/* <img src="assets/images/logo.png" alt="logo" class="logo img-fluid"> */}
            <h4 className="mb-0 logo">LOGO</h4>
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
            <div className="btn  btn-group btn-drop px-0 py-0 ml-sm-3" data-toggle="collapse" href="#searchdrop" aria-expanded="false" aria-controls="searchdrop">
              <button type="button" className="btn btn-danger dropdown-toggle mb-0" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <span className="mr-1"><i className="fas fa-user" /></span>
                <span className="name">{fullname}</span>
              </button>
              <div className="dropdown-menu my-0" id="my-account-dropdown">
                <a className="dropdown-item" href="/premium">Arjoi Premium</a>
                <a className="dropdown-item" id="my-account-drop-tab" data-toggle="pill" href="#my-account" role="tab" aria-controls="my-account" aria-selected="true">My Account</a>
                <a className="dropdown-item" id="order-history-drop-tab" data-toggle="pill" href="#order-history" role="tab" aria-controls="order-history" aria-selected="true">Order History</a>
                <a className="dropdown-item" id="my-wallet-drop-tab" data-toggle="pill" href="#my-wallet" role="tab" aria-controls="my-wallet" aria-selected="true">My Wallet</a>
                <a className="dropdown-item" id="my-address-drop-tab" data-toggle="pill" href="#my-address" role="tab" aria-controls="my-address" aria-selected="true">My Addresses</a>
                <a onClick={()=>{dispatch(logoutUser())
                window.location.reload()} }className="dropdown-item" href="/">Logout</a>
              </div>
            </div>
            <a className="btn btns rounded-0 nav-link d-none d-sm-block" href="/wishlist">
              <span className="mr-1"><i className="fas fa-heart" /></span>
              <span className="name">Wishlist</span>
            </a>
            <a className="btn btns px-0 nav-link d-flex" data-toggle="collapse" href="#sidebar-cart" aria-expanded="false" aria-controls="searchdrop">
              <div className="btn-cart rounded">
                <span className="sprite-icon icon-shopping-cart-alt w-20p" />
              </div>
            </a>
            <Cart/>
          </div> 
        </nav>
      </header>
    )
}

export default Header;

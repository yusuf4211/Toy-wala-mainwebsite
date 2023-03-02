import React, { useEffect, useState } from "react";
import "../../style/css/plugins.css";
import "../../style/css/custom.css";
import { brandslug } from "../../actions/homepage";
import { Link, Redirect } from "react-router-dom";
import {
  searchcategory,
  searchsubcategory,
  searchbrand,
  searchhigherprice,
  searchlowerprice,
  casepaginationsearch,
  searchsortingtype,
  searchsortingorder,
} from "../../actions/product";

import "../../pages/LoginRegister";
import loadjs from "loadjs";
import { useDispatch, useSelector } from "react-redux";

// import { useToasts } from 'react-toast-notifications';
// eslint-disable-next-line
import { searchproduct, title } from "../../actions/product";

import { useToasts } from "react-toast-notifications";

const Header = () => {
  const { addToast } = useToasts();
  const { GLOBALTITLE } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [redirect, setRedirect] = useState(false);

  const search1 = (event) => {
    if (GLOBALTITLE.length < 3) {
      alert("Title Length should be greater than or equal to 3");
      // addToast('Title Length should be greater than or equal to 3', {
      //   appearance: 'warning',
      //   autoDismiss: true,
      // });
    } else {
      dispatch(title(GLOBALTITLE));
      dispatch(searchcategory(null));
      dispatch(searchsubcategory(null));
      dispatch(searchbrand(null));
      dispatch(casepaginationsearch(1));
      dispatch(searchsortingtype(null));
      dispatch(searchsortingorder(1));
      dispatch(searchhigherprice(1000000));
      dispatch(searchlowerprice(0));

      dispatch(searchproduct(0, 1000000));
      if (window.location.href.includes("store")) return 0;
      setRedirect(true);

      // setRedirect(true);
    }
  };
  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {
      loadjs("/assets/js/header.js", function () {});
    });
  }, []);
  // const handleChange=(e)=>{
  // console.log("rojam",e.target.value)
  // if(parseInt(e.target.value)===0)
  // {
  //   dispatch(latitude(28.4595))
  //   dispatch(longitude(77.0266))
  //   dispatch(value(0))
  //   dispatch(searchbylocation(28.4595,77.0266))
  //   if(window.location.href.includes("store"))
  //   return 0
  //   setRedirect(true)
  // }
  // if(parseInt(e.target.value)===1)
  // {
  //   dispatch(latitude(28.5355))
  //   dispatch(longitude(77.3910))
  //   dispatch(value(1))
  //   dispatch(searchbylocation(28.5355,77.3910))
  //   if(window.location.href.includes("store"))
  //   return 0
  //   setRedirect(true)
  // }
  // }
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/store?page=1`} />;
  }

  const openSearch = () => {
    document.getElementById("myOverlay").style.display = "block";
  };

  const closeSearch = () => {
    document.getElementById("myOverlay").style.display = "none";
  };
  return (
    <header
      style={{ backgroundColor: "#2874f0 " }}
      className="site-header px-md-4"
    >
      <nav className="navbar container-fluid navbar-expand-xl py-0 navbar-dark">
        <Link
          className="navbar-brand toywala_brand"
          to={process.env.PUBLIC_URL + "/"}
        >
          <img
            src="/assets/images/logo_toyvala 2.png"
            alt="logo"
            class="logo toyvala-logo img-fluid"
          />
        </Link>

        <div className="nav-btns nav-item ml-auto col px-0 px-ms-3 d-flex align-items-center justify-content-end">
          {/* <div className="input-group col-lg-2 col-md-3 col px-0 d-none d-sm-flex">
              <div className="input-group-prepend bg-none">
                <label className="input-group-text bg-none border-0 text-primary" htmlFor="inputGroupSelect01"><i className="fas fa-map-marker-alt" /></label>
              </div>
              <select value={VAL} onChange={handleChange} className="custom-select border-0" id="inputGroupSelect01">
              <option  selected>Select Location</option>

                <option value={0}>Gurugram</option>
                <option value={1}>Noida</option>
              </select>
            </div> */}
          <div className="col d-none d-md-block">
            <div className="input-group">
              <input
                type="search"
                value={GLOBALTITLE}
                onKeyPress={(event) => {
                  if (event.key === "Enter") {
                    // if (GLOBALTITLE.length === 1) {
                    //   // dispatch(title(null))
                    //   // dispatch(searchproduct(0,1000000));
                    // }
                    if (GLOBALTITLE.length < 3) {
                      alert(
                        "Title Length should be greater than or equal to 3 testing"
                      );
                    } else {
                      dispatch(title(GLOBALTITLE));
                      dispatch(searchcategory(null));
                      dispatch(searchsubcategory(null));
                      dispatch(searchbrand(null));
                      dispatch(casepaginationsearch(1));
                      dispatch(searchsortingtype(null));
                      dispatch(searchsortingorder(1));
                      dispatch(searchhigherprice(1000000));
                      dispatch(searchlowerprice(0));

                      dispatch(searchproduct(0, 1000000));
                      if (window.location.href.includes("store")) return 0;
                      setRedirect(true);
                    }
                  }
                }}
                onChange={(e) => {
                  if (e.target.value.length === 1) {
                    // dispatch(title(null))
                    // dispatch(searchproduct(0,1000000));
                  }
                  dispatch(title(e.target.value));
                }}
                className="form-control required border-0 bg-light-gray"
                placeholder="Search Products..."
              />
              {/* <div className="input-group-append">
                  <span style={{cursor:"pointer"}}  onClick={() => search1()} className="input-group-text border-0 bg-white">
                    <i className="ti-search" />
                  </span>
                </div>  */}
              {
                <div className="input-group-append">
                  <span
                    style={{ cursor: "pointer" }}
                    onClick={() => search1()}
                    className="input-group-text border-0 bg-white"
                  >
                    <i className="ti-search" />
                  </span>
                </div>
              }
            </div>
          </div>
          <div className="col d-md-none d-block ">
            <span
              className="text-white openBtn"
              style={{ paddingLeft: "0px" }}
              onClick={openSearch}
            >
              <i class="fa fa-search" aria-hidden="true"></i>
            </span>

            <div id="myOverlay" class="overlay">
              <span
                class="closebtn"
                onClick={closeSearch}
                title="Close Overlay"
              >
                ×
              </span>
              <div class="overlay-content">
                <div className="input-group">
                  <input
                    type="search"
                    value={GLOBALTITLE}
                    onKeyPress={(event) => {
                      if (event.key === "Enter") {
                        if (GLOBALTITLE.length < 3) {
                          alert(
                            "Title Length should be greater than or equal to 3"
                          );
                        } else {
                          dispatch(title(GLOBALTITLE));
                          dispatch(brandslug(null));

                          dispatch(searchproduct(0, 1000000));
                          if (window.location.href.includes("store")) return 0;
                          setRedirect(true);
                        }
                      }
                    }}
                    onChange={(e) => dispatch(title(e.target.value))}
                    className="form-control required border-0 bg-light-gray "
                    placeholder="Search Products..."
                  />
                  {
                    <div className="input-group-append">
                      <span
                        style={{ cursor: "pointer" }}
                        onClick={() => search1()}
                        className="input-group-text border-0 bg-white"
                      >
                        <i className="ti-search" />
                      </span>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>

          {/* <a className="btn btn-search rounded-0 nav-link d-md-none" data-toggle="collapse" href="#searchdrop"  aria-expanded="false" aria-controls="searchdrop">
              <span className><i className="ti-search" /></span>
            </a> */}

          <a
            class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open"
            data-toggle="modal"
            href="#login-signup-modal"
            aria-expanded="false"
            aria-controls="login-signup-modal-title"
            data-href="#signup"
          >
            <span class="mr-1">
              <i class="fas fa-user "></i>
            </span>
            <span
              style={{ color: "#fff" }}
              class="name text-uppercase log-out-icon"
            >
              Sign up
            </span>
          </a>
          <a
            class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open"
            data-toggle="modal"
            href="#login-signup-modal"
            aria-expanded="false"
            aria-controls="login-signup-modal-title"
            data-href="#login"
          >
            <img
              src="/assets/images/sign.png"
              alt=""
              className="img-fluid mr-1"
            />
            <span class="sprite-icon icon-sigin-alt w-20p log-out-icon"></span>
            <span
              style={{ color: "#fff" }}
              class="name text-uppercase log-out-icon"
            >
              Login
            </span>
          </a>
          {/* <a class="btn text-dark btns rounded-0 nav-link signup-tab-open" data-backdrop="static" data-keyboard="false" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title"
           data-href="#signup">

            <span class=""><i class="fas fa-user mr-1"></i></span>
            <span class="name">Sign up</span>
          </a>

          <a class="btn text-dark btns rounded-0 nav-link d-flex align-items-center signup-tab-open" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-href="#login"> 
          <img src="/assets/images/sign.png" alt="" className="img-fluid mr-1" /> */}

          {/* <span class="sprite-icon icon-sigin-alt w-20p"></span>  */}
          {/* <span class="name">Login</span>  </a> */}
          {/* <div class="dropdown-menu my-0" id="my-account-dropdown">
            <a class="dropdown-item" href="#">Arjoi Premium</a>
            <a class="dropdown-item" id="my-account-drop-tab" data-toggle="pill" href="#my-account" role="tab" aria-controls="my-account" aria-selected="true">My Account</a>
            <a class="dropdown-item" id="order-history-drop-tab" data-toggle="pill" href="#order-history" role="tab" aria-controls="order-history" aria-selected="true">Order History</a>
            <a class="dropdown-item" id="my-wallet-drop-tab" data-toggle="pill" href="#my-wallet" role="tab" aria-controls="my-wallet" aria-selected="true">My Wallet</a>
            <a class="dropdown-item" id="my-address-drop-tab" data-toggle="pill" href="#my-address" role="tab" aria-controls="my-address" aria-selected="true">My Addresses</a>
            <a class="dropdown-item" href="#">Logout</a>
          </div> */}
          {/* eslint-disable-next-line */}
          <a
            onClick={() => {
              addToast("Please Login", {
                appearance: "warning",
                autoDismiss: true,
              });
            }}
            className="btn btns rounded-0 nav-link d-none d-sm-block"
          >
            <span className="mr-1">
              <i className="fas fa-heart" />
            </span>
            {/* <span
              style={{ color: "#fff" }}
              className="name text-uppercase log-out-icon"
            >
              Wishlist
            </span> */} 
          </a>
          <span
            onClick={() => {
              addToast("Please Login", {
                appearance: "warning",
                autoDismiss: true,
              });
            }}
            className="btn btns px-0 nav-link d-flex"
          >
            <div className="btn-cart rounded">
              <span className="sprite-icon icon-shopping-cart-alt w-20p" />
            </div>
          </span>
          {/* CART START */}

          {/* CART CLOSED */}
          <div className="collapse fade">
            <a
              className="close p-4"
              data-toggle="collapse"
              href="#searchdrop"
              aria-expanded="false"
              aria-controls="searchdrop"
            >
              <i className="fas fa-times" />
            </a>
            <div className="d-flex align-items-center h-100 w-100">
              <div className="card card-body rounded-0 p-0 border-0">
                <div className="col-md-10 col-11 align-self-center text-center">
                  <h3 className="main-heading text-uppercase text-center">
                    What are you looking for?
                  </h3>
                  <input
                    type="text"
                    className="form-control rounded-0 h-100 py-3 my-3"
                    placeholder="ENTER YOUR SEARCH HERE"
                    aria-describedby="basic-addon1"
                  />
                  <div className="text-center">
                    <button className="btn btn-primary rounded-0" type="button">
                      Find
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

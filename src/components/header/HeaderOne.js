import React, { useEffect, useState } from "react";
import "../../style/css/plugins.css";

import "../../style/css/custom.css";
import Cart from "../../pages/Cart";
import { brandslug } from "../../actions/homepage";

import { logoutUser } from "../../actions/login";
import { useDispatch, useSelector } from "react-redux";
import { Redirect, Link } from "react-router-dom";
import { useToasts } from 'react-toast-notifications'
import loadjs from "loadjs";

// import loadjs from 'loadjs';

// import { useToasts } from 'react-toast-notifications';
import { searchproduct, title } from "../../actions/product";
import { ActiveAccount, loadprofile } from "../../actions/address";

import { fetchcart } from "../../actions/cart";
import { WISHLIST } from "../../reducers/wishlist";
const Header = () => {
  const { CARTITEMS, WISHLIST, GLOBALTITLE } = useSelector((state) => state);
  console.log("globaltitleYes",GLOBALTITLE)

  const { LOADPROFILE } = useSelector((state) => state);
 
  const [fullname, setfullname] = useState("");
  const [redirect, setRedirect] = useState(false);
  const {addToast} = useToasts()
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(loadprofile());
  }, [dispatch]);
  useEffect(() => {
    // var userData=JSON.parse(localStorage.getItem("userData"))
    if (LOADPROFILE)
      setfullname(LOADPROFILE.firstName + " " + LOADPROFILE.lastName);
  }, [LOADPROFILE]);

  const search1 = (GLOBALTITLE) => {
    // if (GLOBALTITLE.length < 3) {
      // console.log("shubham")
    //   console.log(GLOBALTITLE.length, 'valuelkjalskdjflaskj')
      // alert("Title Length should be greater than or equal to 3");
      // addToast('Title Length should be greater than or equal to 3', {
      //   appearance: 'warning',
      //   autoDismiss: true,
      // });
    // }
    if (GLOBALTITLE === GLOBALTITLE) {
      if (GLOBALTITLE.length < 3) {
        alert(
          "Title Length should be greater than or equal to 3"
        );
      }
     else {
      dispatch(title(GLOBALTITLE));
      dispatch(brandslug(null));


      dispatch(searchproduct(0, 1000000));
      if (window.location.href.includes("store")) return 0;
      setRedirect(true);

      setRedirect(true);
    }
  }};
  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {
      loadjs("/assets/js/header.js", function () {});
    });
    dispatch(fetchcart());
  }, [dispatch]);

  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/toystore`} />;
  }
  function myFunction() {
    var element = document.getElementById("mycart");
    element.classList.toggle("overflow-hidden");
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
      className="site-header custom-shadow px-md-4"
    >
      <nav className="navbar container-fluid navbar-expand-xl px-md-0 py-0 navbar-dark">
        <Link to="/" className="navbar-brand toyvala_brand">
          <img
            src="/assets/images/logo_toyvala 2.png"
            alt="logo"
            className="logo toyvala-logo img-fluid"
          />
        </Link>
        <div className="nav-btns nav-item ml-auto col px-0 px-ms-3 d-flex align-items-center justify-content-end">
          {/* <div className="input-group col-lg-2 col-md-3 col px-0 d-none d-sm-flex">
              <div className="input-group-prepend bg-none">
                <label className="input-group-text bg-none border-0 text-primary" htmlFor="inputGroupSelect01"><i className="fas fa-map-marker-alt" /></label>
              </div>
              <select className="custom-select border-0" id="inputGroupSelect01">
                <option selected>Gurgaon</option>
                <option value={1}>One</option>
                <option value={2}>Two</option>
                <option value={3}>Three</option>
              </select>
            </div> */}
          <div className="col d-none d-md-block">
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
                    onClick={() => search1(GLOBALTITLE)}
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
                        onClick={() => search1(GLOBALTITLE)}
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
          <div
            className="btn  btn-group btn-drop px-0 py-0 ml-sm-3"
            data-toggle="collapse"
            href="#searchdrop"
            aria-expanded="false"
            aria-controls="searchdrop"
          >
            <button
              type="button"
              className="btn btn-danger dropdown-toggle mb-0"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              <span className="mr-1">
                <i className="fas fa-user" />
              </span>
              <span style={{ color: "#fff" }} className="name user-name">
                <span className="d-md-inline-block d-none">{fullname}</span>
              </span>
            </button>
            {/* <div className="dropdown-menu my-0" id="my-account-dropdown">
                <a className="dropdown-item" href="/premium">Arjoi Premium</a>
                <Link to={process.env.PUBLIC_URL + `/my-account`}><a className="dropdown-item" id="my-account-drop-tab" data-toggle="pill" href="#my-account" role="tab" aria-controls="my-account" aria-selected="true">My Account</a></Link>
                <a className="dropdown-item" id="order-history-drop-tab" data-toggle="pill" href="#order-history" role="tab" aria-controls="order-history" aria-selected="true">Order History</a>
                <a className="dropdown-item" id="my-wallet-drop-tab" data-toggle="pill" href="#my-wallet" role="tab" aria-controls="my-wallet" aria-selected="true">My Wallet</a>
                <a className="dropdown-item" id="my-address-drop-tab" data-toggle="pill" href="#my-address" role="tab" aria-controls="my-address" aria-selected="true">My Addresses</a>
                <a onClick={()=>{dispatch(logoutUser())
                window.location.reload()} }className="dropdown-item" href="/">Logout</a>
              </div> */}
            <div className="dropdown-menu my-0">
              {/* <Link to="/premium" className="dropdown-item"><span >Arjoi Premium</span></Link> */}

              <Link to="/my-account" className="dropdown-item">
                <span
                  onClick={() => {
                    dispatch(ActiveAccount("myAccount"));
                    localStorage.setItem("ActiveAccount", "myAccount");
                  }}
                >
                  My Account
                </span>
              </Link>
              <Link to="/my-account" className="dropdown-item">
                <span
                  onClick={() => {
                    dispatch(ActiveAccount("myOrder"));

                    localStorage.setItem("ActiveAccount", "myOrder");
                  }}
                >
                  Order History
                </span>
              </Link>
              {/* <Link to="/my-account" className="dropdown-item" ><span onClick={()=>{
                                                      dispatch(ActiveAccount('myWallet'))

                  localStorage.setItem('ActiveAccount', 'myWallet')}}>My Wallet</span></Link> */}

              <Link to="/my-account" className="dropdown-item">
                <span
                  onClick={() => {
                    dispatch(ActiveAccount("myAddress"));

                    localStorage.setItem("ActiveAccount", "myAddress");
                  }}
                >
                  My Addresses
                </span>
              </Link>

              <a
                onClick={() => {
                  dispatch(logoutUser());
                  window.location.reload();
                }}
                className="dropdown-item"
                href="/"
              >
                Logout
              </a>
              {/* <div class="dropdown-menu my-0" id="my-account-dropdown">
              <a class="dropdown-item" href="/premium">Arjoi Premium</a>
              <Link to={process.env.PUBLIC_URL + `/my-account`}> <a class="dropdown-item" id="my-account-drop-tab" href="/my-account#my-account">My Account</a></Link>
              <a class="dropdown-item" id="order-history-drop-tab" href="/my-account#order-history">Order History</a>
              <a class="dropdown-item" id="my-wallet-drop-tab" href="/my-account#my-wallet">My Wallet</a>
              <a class="dropdown-item" id="my-address-drop-tab" href="/my-account#my-address">My Addresses</a>
              <a onClick={()=>{dispatch(logoutUser())
                window.location.reload()} } class="dropdown-item" href="/">Logout</a> */}
            </div>
          </div>
          <Link to={process.env.PUBLIC_URL + `/wishlist`}>
            {" "}
            <div className="btn btns rounded-0 nav-link" href="/wishlist">
              <div className="mr-3">
                <i className="fas fa-heart" />
                <span
                  style={{
                    color: "#fff",
                    fontSize: "12px",
                    lineHeight: "21px",
                    position: "absolute",
                    top: "18px",
                    backgroundColor: "#E56C25",
                    width: "21px",
                    height: "21px",
                    borderRadius: "100%",
                    filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))",
                  }}
                >
                  {WISHLIST.length > 0 ? WISHLIST.length : 0}
                </span>
              </div>
              {/* <span style={{ color: "#fff" }} className="name wish-list">
                Wishlist
              </span> */}
            </div>
          </Link>
          <a
            onClick={() => {
              dispatch(fetchcart());
            }}
            className="btn btns px-0 nav-link d-flex"
            data-toggle="collapse"
            href="#sidebar-cart"
            aria-expanded="false"
            aria-controls="searchdrop"
            // className=""
          >
            <div className="btn-cart rounded">
              <span className="sprite-icon icon-shopping-cart-alt w-20p" />
            </div>
            <span className="count-style">
              {CARTITEMS.length > 0 ? CARTITEMS.length : 0}
            </span>
          </a>
          <Cart />
        </div>
      </nav>
    </header>
  );
};

export default Header;

import React, { useEffect, useState, useRef } from "react";
import "../../style/css/plugins.css";
import { useDispatch, useSelector } from "react-redux";
import { Link, Redirect, useHistory } from "react-router-dom";

import "../../style/css/custom.css";
import {
  productdetail,
  similarproduct,
  blockbusteroffers,
} from "../../actions/product";
import { useToasts } from "react-toast-notifications";
import { addcart } from "../../actions/cart";
import {
  allcategoryslug,
  allsubcategoryslug,
  allbrandslug,
  allhigherprice,
  alllowerprice,
  casepaginationall,
  allsorttype,
  allsortorder,
} from "../../actions/product";
import Address from "../../pages/Address";
import MyAccount from "../../pages/MyAccount";

const OfferForYou = () => {
  const { BLOCKBUSTER, LOADADDRESS } = useSelector((state) => state);
  console.log("blockbuster", Boolean(!LOADADDRESS));
  const { authenticated } = useSelector((state) => state);
  const dispatch = useDispatch();
  const { addToast } = useToasts();

  const [redirect, setRedirect] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const myRefname = useRef(null);
  const handleClick = () => {
    // myRefname.current.focus();
    myRefname.current.dispatchEvent(
      new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      })
    );
  };
  useEffect(() => {
    dispatch(blockbusteroffers());
  }, [dispatch]);

  const addToCart = (productId, addToast) => {
    if (authenticated === true) dispatch(addcart(productId, 1, addToast));
    else {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick();
    }
  };
  const [address, setAddress] = useState(false);
  const history = useHistory();
  console.log(address, "address");
  const handleModalOpen = () => {
    // setIsOpen(!isOpen);
    addToast("You have not added your address", {
      appearance: "error",
      autoDismiss: true,
    });

    history.push("/my-account");
    // handleClick();
  };

  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/shopall?page=1`} />;
  }

  return (
    <section
      style={{ display: BLOCKBUSTER.length > 0 ? "" : "none" }}
      className="offers"
    >
      <div className="container-fluid px-md-5">
        <div className="row section-heading text-center justify-content-center">
          <h2 className="main-heading">Blockbuster Offers</h2>
        </div>
        <div className="row row-cols-xl-5 row-cols-lg-4 row-cols-md-4 row-cols-sm-3  row-cols-2">
          {BLOCKBUSTER && BLOCKBUSTER.length > 0
            ? BLOCKBUSTER.map((value, index) => {
                return (
                  <div style={{ cursor: "pointer" }} className="col">
                    <div href="/" className="card product product-simple">
                      <div className="product-simple-top pb-4">
                        <div className="d-flex justify-content-end">
                          <span className="badge badge-info">
                            -
                            {Math.abs(
                              parseInt(
                                ((value.mrp - value.price) / value.mrp) * 100
                              )
                            )}
                            %
                          </span>
                        </div>

                        {value.productCatalogue !== null &&
                        (value.productCatalogue.imageUrls[0] ||
                          value.selectedVariant.imageUrls[0]) ? (
                          <Link
                            to={{
                              pathname:
                                process.env.PUBLIC_URL +
                                "/product-details/" +
                                value.slug,
                            }}
                            target="_blank"
                          >
                            <img
                              onClick={() => {
                                dispatch(productdetail(null));
                                dispatch(similarproduct([]));
                              }}
                              src={
                                value.selectedVariant &&
                                value.selectedVariant.imageUrls.length > 0
                                  ? value.selectedVariant.imageUrls[0].url
                                  : value.productCatalogue.imageUrls[0].url
                              }
                              alt=""
                              className="img-fluid w-100"
                            />
                          </Link>
                        ) : (
                          <img
                            src="/assets/images/no-image.jpg"
                            alt=""
                            className="img-fluid w-100"
                          />
                        )}
                        {/* <img src="assets/images/product/ferrero-rocher.png" alt="" className="img-fluid w-100" />  */}

                        {value.stock === 0 ? (
                          <div className="text-center px-sm-3 mt-4">
                            <p style={{ color: "red" }}>Out Of Stock</p>
                            {/* <button onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary rounded-pill btn-block">Add to Cart</button> */}
                          </div>
                        ) : (
                          <div className="text-center px-sm-3 mt-4">
                            <button
                              onClick={
                                () =>
                                  LOADADDRESS.length > 0
                                    ? addToCart(value._id, addToast)
                                    : handleModalOpen(addToast)
                                // <Address />
                              }
                              className="btn btn-outline-primary rounded-pill btn-block"
                              style={{ fontSize: "12px" }}
                            >
                              Add to Cart{" "}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <Link
                      to={{
                        pathname:
                          process.env.PUBLIC_URL +
                          "/product-details/" +
                          value.slug,
                      }}
                    >
                      <div
                        onClick={() => {
                          dispatch(productdetail(null));
                          dispatch(similarproduct([]));
                        }}
                        className="card-body text-center text-capitalize"
                      >
                        <span
                          href="/"
                          className="card product product-simple"
                        ></span>
                        <span
                          href="/"
                          className="mb-2 product-name text-capitalize"
                        >
                          {value.catalogueName}
                        </span>
                        {/* <br/> */}
                        <small>
                          {value.selectedVariant.variant[0]
                            ? "(" +
                              value.selectedVariant.variant[0].parentVariant
                                .variantName
                            : ""}
                          {value.selectedVariant.variant[0] ? "-" : ""}
                          {value.selectedVariant.variant[0]
                            ? value.selectedVariant.variant[0].value
                            : ""}
                        </small>
                        <small>
                          {value.selectedVariant.variant[1]
                            ? ", " +
                              value.selectedVariant.variant[1].parentVariant
                                .variantName
                            : ""}
                          {value.selectedVariant.variant[1] ? "-" : ""}
                          {value.selectedVariant.variant[1]
                            ? value.selectedVariant.variant[1].value
                            : ""}
                        </small>
                        {value.selectedVariant.variant[2] ? "," : ""}
                        {value.selectedVariant.variant[1] ? <br></br> : null}
                        <small>
                          {value.selectedVariant.variant[2]
                            ? " " +
                              value.selectedVariant.variant[2].parentVariant
                                .variantName
                            : ""}
                          {value.selectedVariant.variant[2] ? "-" : ""}
                          {value.selectedVariant.variant[2]
                            ? value.selectedVariant.variant[2].value + ")"
                            : ""}
                        </small>
                        {value.selectedVariant.variant[2] ? <br></br> : null}
                        <p className="product-price">
                          <i className="fas fa-rupee-sign" /> {value.price}
                        </p>
                      </div>
                    </Link>
                  </div>
                );
              })
            : null}
        </div>
        <button
          style={{ display: "none" }}
          ref={myRefname}
          class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open"
          data-toggle="modal"
          href="#login-signup-modal"
          aria-expanded="false"
          aria-controls="login-signup-modal-title"
          data-href="#login"
        ></button>
        <div className="row">
          <div className="col-12 text-center">
            <span
              onClick={() => {
                dispatch(allcategoryslug(null));
                dispatch(allsubcategoryslug(null));
                dispatch(allbrandslug(null));
                dispatch(allhigherprice(1000000));
                dispatch(alllowerprice(0));
                dispatch(casepaginationall(1));

                dispatch(allsorttype(null));
                dispatch(allsortorder(1));
                setRedirect(true);
              }}
              className="btn btn-primary px-5"
            >
              Explore All Products
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferForYou;

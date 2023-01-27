import React, { useEffect, useRef } from "react";
import "../../style/css/plugins.css";

import "../../style/css/custom.css";
import { Link } from "react-router-dom";

import loadjs from "loadjs";
import "../../style/css/_preloader.scss";
import { useDispatch, useSelector } from "react-redux";
import { addcart } from "../../actions/cart";
import { productdetail, similarproduct } from "../../actions/product";
import { useToasts } from "react-toast-notifications";
const ProductSimilar = ({ product }) => {
  console.log("similarproducts----->", product);
  const [show, setShow] = React.useState(false);
  const dispatch = useDispatch();
  const { authenticated } = useSelector((state) => state);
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

  const { addToast } = useToasts();
  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {
      loadjs("/assets/plugins/slick/slick.min.js", function () {
        loadjs("/assets/js/productcarousel.js", function () {
          setShow(true);
        });
      });
    });
  });
  const addToCart = (productId, addToast) => {
    if (authenticated === true) dispatch(addcart(productId, 1, addToast));
    else {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick();
    }
  };

  return (
    <>
      <section className="sold-product pt-0">
        <div key="uniqueKey" className="container-fluid px-md-5">
          <div className="row section-heading text-center justify-content-center">
            <h2 className="main-heading">Similar Toys</h2>
          </div>
          {/* {show===false?(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):(null)} */}
          <div
            style={{ display: show ? "" : "none" }}
            className="product-items-carousel mx-md-5"
          >
            {product && product.length > 0 ? (
              product.map((value, index) => {
                return (
                  <div className="col-md-3 col-sm-6" key={index}>
                    <span href="/" className="card product ">
                      <div className="-top pb-4">
                        <div className="d-flex justify-content-end">
                          <Link
                            to={{
                              pathname:
                                process.env.PUBLIC_URL +
                                "/product-details/" +
                                value.slug,
                            }}
                          >
                            <span
                              onClick={() => {
                                dispatch(productdetail(null));
                                dispatch(similarproduct([]));
                              }}
                              className="badge badge-info product-discount"
                            >
                              -
                              {Math.abs(
                                parseInt(
                                  ((value.mrp - value.price) / value.mrp) * 100
                                )
                              )}
                              %
                            </span>
                          </Link>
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
                          <Link
                            to={{
                              pathname:
                                process.env.PUBLIC_URL +
                                "/product-details/" +
                                value.slug,
                            }}
                          >
                            <img
                              onClick={() => {
                                dispatch(productdetail(null));
                                dispatch(similarproduct([]));
                              }}
                              src="/assets/images/no-image.jpg"
                              alt=""
                              className="img-fluid w-100"
                            />
                          </Link>
                        )}
                        {/* <img src="/assets/images/product/dragon-fruit.png" alt="" className="img-fluid w-100" /> */}
                        {value.stock === 0 ? (
                          <div className="text-center px-sm-3 mt-4">
                            <p style={{ color: "red" }}>Out Of Stock</p>
                            {/* <button onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary rounded-pill btn-block">Add to Cart</button> */}
                          </div>
                        ) : (
                          <div className="text-center px-sm-3 mt-4">
                            <button
                              onClick={() => addToCart(value._id, addToast)}
                              className="btn btn-outline-primary rounded-pill btn-block"
                            >
                              Add to Cart
                            </button>
                          </div>
                        )}
                      </div>
                    </span>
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
                        <span href="/" className="card product "></span>
                        <span
                          href="/"
                          className="mb-2 product-name text-capitalize"
                        >
                          {value.productCatalogue !== null
                            ? value.productCatalogue.name
                            : ""}
                        </span>
                        <br />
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
            ) : (
              <div>
                <img
                  src="/assets/images/no-product.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            )}
          </div>
        </div>
      </section>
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
    </>
  );
};

export default ProductSimilar;

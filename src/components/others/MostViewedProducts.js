import React, { useState, useEffect, useRef } from "react";
import "../../style/css/plugins.css";
import { Link } from "react-router-dom";
import Slider from "react-slick/lib/slider";

import "../../style/css/custom.css";
import loadjs from "loadjs";
// import '../../style/css/_preloader.scss'

import { useDispatch, useSelector } from "react-redux";
import { productdetail, similarproduct } from "../../actions/product";
import { useToasts } from "react-toast-notifications";
import { addcart } from "../../actions/cart";

const MostViewedProducts = () => {
  const { MOSTVIEWED } = useSelector((state) => state);
  const [show, setShow] = useState(false);
  const { authenticated } = useSelector((state) => state);
  const dispatch = useDispatch();
  const { addToast } = useToasts();
  const myRefname = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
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
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);

  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        // style={{ ...style, display: "block", background: "green" }}
        onClick={onClick}
      >
        <button className="btn px-2 me-3 sprite-icon icon-arrow-left w-40p slick-arrow">
          {/* <i class="bi bi-arrow-left-short h3 text-white"></i> */}
        </button>
      </div>
    );
  }

  // forward button of an Carousel

  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        // style={{ ...style, display: "block", background: "red" }}
        onClick={onClick}
      >
        <button className="btn  px-2 sprite-icon icon-arrow-right w-40p slick-arrow most_viewed" style={{left:"28px"}}>
          {/* <i class="bi bi-arrow-right-short h3 text-white"></i> */}
        </button>
      </div>
    );
  }

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 2,
    initialSlide: 0,
    // centerMode: true,
    // variableWidth: true,
    prevArrow: <SamplePrevArrow />,
    nextArrow: <SampleNextArrow />,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <section
      style={{ display: MOSTVIEWED.length > 3 ? "" : "none" }}
      className="viewed-product pt-0 px-md-5"
    >
      {/* <section style={{display:MOSTVIEWED.length>0?"":"none"}} className="viewed-product pt-0"> */}
      {/* {show===false?(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):(null)} */}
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
      <div
        style={{ display: show ? "" : "none" }}
        className="container-fluid px-md-5 padding0"
      >
        <div className="row section-heading text-center justify-content-center">
          <h2 className="main-heading">Most Viewed Toys</h2>
        </div>
        {isLoading ? (
          <div className="col-12 text-center py-2">
            <div class="spinner-border"></div>
          </div>
        ) : (
          <div className="product-items-carousel">
                 <Slider {...settings}>
            {MOSTVIEWED && MOSTVIEWED.length > 0
              ? MOSTVIEWED.map((value, index) => {
                  return (
                    <div
                      style={{ cursor: "pointer" }}
                      className=""
                    >
                      <div
                        href="/"
                        className="card product product-simple product-size px-3"
                      >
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
                              style={{ width: "100%", hight: "250px" }}
                            />
                          )}
                          {/* <img src="assets/images/product/ferrero-rocher.png" alt="" className="img-fluid w-100" /> */}
                          {value.stock === 0 ? (
                            <div className="text-center px-sm-3 mt-4 mb-3">
                              <p style={{ color: "red" }}>Out Of Stock</p>
                              {/* <button onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary rounded-pill btn-block">Add to Cart</button> */}
                            </div>
                          ) : (
                            <div className="text-center  mt-4">
                              <button
                                onClick={() => addToCart(value._id, addToast)}
                                className="btn btn-outline-primary rounded-pill  btn-block"
                              >
                                Add to Cart
                              </button>
                            </div>
                          )}{" "}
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
              : null}
              </Slider>
           </div>
        )}
      </div>
    </section>
  );
};

export default MostViewedProducts;

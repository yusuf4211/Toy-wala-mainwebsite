import React, { useEffect, useState } from "react";
import "../../style/css/custom.css";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import loadjs from "loadjs";
import Slider from "react-slick/lib/slider";

import { categoryslug } from "../../actions/homepage";
import {
  loadbrand,
  loadSubcategorybycategory,
  loadProductbycategory,
} from "../../actions/product";

const Categories = () => {
  const dispatch = useDispatch();
  const [show, setShow] = React.useState(false);
  const { NAVDATA, CATSLUG, authenticated } = useSelector((state) => state);
  console.log("rjjjjj======>>>>", CATSLUG);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);
  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {
      loadjs("/assets/plugins/slick/slick.min.js", function () {
        loadjs("/assets/js/category.js", function () {
          setShow(true);
        });
      });
    });
  });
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
        <button className="btn  px-2 sprite-icon icon-arrow-right w-40p slick-arrow">
          {/* <i class="bi bi-arrow-right-short h3 text-white"></i> */}
        </button>
      </div>
    );
  }

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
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
          slidesToShow: 8,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 7,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="categories-product pt-0 pb-2 px-sm-3 categories-slider-custom">
      <div className="container-fluid">
        <div className="row">
          {/* 
        {show===false?(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):(null)} */}

          <div style={{ display: show ? "" : "none" }} className="col-12 ">
            <div className="border-bottom">
              {/* {NAVDATA && NAVDATA.length > 0
                ? NAVDATA.map((value, index) => {
                    return (
                      <Link
                        to={
                          authenticated
                            ? process.env.PUBLIC_URL +
                              "/toyvala-shop/" +
                              value.slug +
                              "?page=1"
                            : process.env.PUBLIC_URL +
                              "/shop/" +
                              value.slug +
                              "?page=1"
                        }
                        className="card text-center col-auto pt-4 pb-2"
                      >
                        <div className="card-body px-0">
                          <span
                            onClick={() => {
                              dispatch(categoryslug(value.slug));
                              dispatch(loadSubcategorybycategory());
                              dispatch(loadProductbycategory());

                              dispatch(loadbrand());
                              
                            }}
                          >
                            {value.image === "" ? <img src="/assets/images/no-image.jpg" className="img-fluid" alt="" style={{ height: "81px", width: "81px",margin: "0px auto", borderRadius: "50%", border: "1px solid #e56c25",padding:" 5px"}} />
                      :
                      <img src={value.image} className="img-fluid" alt="" style={{ height: "81px", width: "81px",margin: "0px auto", borderRadius: "50%", border: "1px solid #e56c25",padding:" 5px"}}  />
                  }
                            <div className="card-body px-0" style = {{margin : "auto",padding:"15px"}}>
                              <p
                                className={
                                  CATSLUG === value.slug
                                    ? "brand-nav-color text-capitalize pt-2"
                                    : "text-capitalize pt-2"
                                }
                              >
                              
                                {value.name}
                            
                              
                              </p>
                            </div>
                          </span>
                        </div>
                      </Link>
                    );
                  })
                : null} */}
              {isLoading ? (
                  <div className="col-12 text-center py-2">
                     <div class="spinner-border"></div>
                  </div>
              ) : (
                <Slider {...settings}>
                  {NAVDATA.length > 0
                    ? NAVDATA.map((value, index) => {
                        return (
                          <Link
                            to={
                              authenticated
                                ? process.env.PUBLIC_URL +
                                  "/toyvala-shop/" +
                                  value.slug +
                                  "?page=1"
                                : process.env.PUBLIC_URL +
                                  "/shop/" +
                                  value.slug +
                                  "?page=1"
                            }
                            className=" text-center w-100"
                          >
                            <div className="card-body px-0 pb-0">
                              <span
                                onClick={() => {
                                  dispatch(categoryslug(value.slug));
                                  dispatch(loadSubcategorybycategory());
                                  dispatch(loadProductbycategory());

                                  dispatch(loadbrand());
                                }}
                              >
                                {value.image === "" ? (
                                  <img
                                    src="/assets/images/no-image.jpg"
                                    className="img-fluid"
                                    alt=""
                                    style={{
                                      height: "81px",
                                      width: "81px",
                                      margin: "0px auto",
                                      borderRadius: "50%",
                                      border: "1px solid #e56c25",
                                      padding: " 5px",
                                    }}
                                  />
                                ) : (
                                  <img
                                    src={value.image}
                                    className="img-fluid"
                                    alt=""
                                    style={{
                                      height: "81px",
                                      width: "81px",
                                      margin: "0px auto",
                                      borderRadius: "50%",
                                      border: "1px solid #e56c25",
                                      padding: " 5px",
                                    }}
                                  />
                                )}
                                <div
                                  className="card-body px-0 pb-0"
                                  style={{ margin: "auto", padding: "15px" }}
                                >
                                  <p
                                    className={
                                      CATSLUG === value.slug
                                        ? "brand-nav-color text-capitalize pt-2"
                                        : "text-capitalize pt-2"
                                    }
                                  >
                                    {value.name}
                                  </p>
                                </div>
                              </span>
                            </div>
                          </Link>
                        );
                      })
                    : null}
                </Slider>
              )}
              {/* <Link to="/toyvala-shop" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  All
                </div>
              </Link> */}
              {/* <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Actions
                </div>
              </Link> */}
              {/*<Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'}> 
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Bath Toys
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Board Games
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Eggs &amp; Dairy
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Indoor Outdoor Play
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card active text-center col-auto py-4">
                <div className="card-body px-3">
                  Puzzle
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Sport
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Cars
                </div>
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;

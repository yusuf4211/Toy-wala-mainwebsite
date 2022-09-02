import React, { useEffect } from "react";
import "../../style/css/custom.css";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import loadjs from "loadjs";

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

  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {
      loadjs("/assets/plugins/slick/slick.min.js", function () {
        loadjs("/assets/js/category.js", function () {
          setShow(true);
        });
      });
    });
  });

  return (
    <section className="categories-product pt-0 pb-2 px-sm-3">
      <div className="container-fluid">
        <div className="row">
          {/* 
        {show===false?(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):(null)} */}

          <div
            style={{ display: show ? "" : "none" }}
            className="col-12 categories-product-slider"
          >
            <div className="categories-product-carousel border-bottom pb-0">
              {NAVDATA && NAVDATA.length > 0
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
                : null}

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

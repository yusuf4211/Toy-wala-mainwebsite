import React, { useRef } from "react";
import "../../style/css/plugins.css";
import "../../style/css/custom.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// import {productslug,loadProductDetails,productdetail} from '../../actions/product'

import { productdetail, similarproduct } from "../../actions/product";
import { addcart } from "../../actions/cart";
import { useToasts } from "react-toast-notifications";

const ProductCard = () => {
  const { PRODUCTLIST, authenticated } = useSelector((state) => state);
  console.log("PRODUCTLIST", PRODUCTLIST);

  const dispatch = useDispatch();
  const { addToast } = useToasts();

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

  const addToCart = (productId, addToast) => {
    if (authenticated === true) dispatch(addcart(productId, 1, addToast));
    else {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick();
    }
  };

  return (
    <>
      {PRODUCTLIST && PRODUCTLIST.length > 0 ? (
        PRODUCTLIST.map((value, index) => {
          return (
            <div className="col-xxl-3 col-lg-3 col-md-6 col-sm-6 py-3 col-6">
              <div
                className="product product-item h-100 d-flex flex-column justify-content-between"
                style={{ cursor: "pointer" }}
              >
                <div className="d-flex justify-content-end">
                  {value.price !== value.mrp && (
                    <span
                      onClick={() => {
                        dispatch(productdetail(null));
                        dispatch(similarproduct([]));
                      }}
                      className="badge badge-info"
                    >
                      -
                      {Math.abs(
                        parseInt(((value.mrp - value.price) / value.mrp) * 100)
                      )}
                      %
                    </span>
                  )}
                </div>
                {/* <Link to="/product-details" className="product-img"> */}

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
                    <div style={{ width: "100" }} className="edit-image">
                      <img
                        onClick={() => {
                          dispatch(productdetail(null));
                          dispatch(similarproduct([]));
                        }}
                        src={
                          value.selectedVariant &&
                          value.selectedVariant.imageUrls.length
                            ? value.selectedVariant.imageUrls[0].url
                            : value.productCatalogue.imageUrls[0].url
                        }
                        alt=""
                        style={{
                          height: "150px",
                          width: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </div>
                  </Link>
                ) : (
                  <div>
                    <img
                      src="/assets/images/no-image.jpg"
                      alt=""
                      className="img-fluid"
                    />
                  </div>
                )}

                <div className="d-flex justify-content-between py-2 text">
                  <Link
                    to={{
                      pathname:
                        process.env.PUBLIC_URL +
                        "/product-details/" +
                        value.slug,
                    }}
                  >
                    <p
                      onClick={() => {
                        dispatch(productdetail(null));
                        dispatch(similarproduct([]));
                      }}
                      className="product-name text-capitalize"
                    >
                      {value.catalogueName}
                      <br />
                    </p>
                  </Link>
                  <div>
                    <Link
                      to={{
                        pathname:
                          process.env.PUBLIC_URL +
                          "/product-details/" +
                          value.slug,
                      }}
                    ></Link>
                  </div>
                </div>

                <Link
                  to={{
                    pathname:
                      process.env.PUBLIC_URL + "/product-details/" + value.slug,
                  }}
                >
                  <span
                    onClick={() => {
                      dispatch(productdetail(null));
                      dispatch(similarproduct([]));
                    }}
                    className="product-name text-capitalize"
                  >
                    <small>
                      {value.selectedVariant.variant[0]
                        ? value.selectedVariant.variant[0].parentVariant
                            .variantName
                        : ""}
                      {value.selectedVariant.variant[0] ? "-" : ""}
                      {value.selectedVariant.variant[0]
                        ? value.selectedVariant.variant[0].value
                        : ""}
                    </small>
                    <br></br>
                    <small>
                      {value.selectedVariant.variant[1]
                        ? " " +
                          value.selectedVariant.variant[1].parentVariant
                            .variantName
                        : ""}
                      {value.selectedVariant.variant[1] ? "-" : ""}
                      {value.selectedVariant.variant[1]
                        ? value.selectedVariant.variant[1].value
                        : ""}
                    </small>
                    {value.selectedVariant.variant[1] ? <br></br> : null}
                    <small>
                      {" "}
                      {value.selectedVariant.variant[2]
                        ? " " +
                          value.selectedVariant.variant[2].parentVariant
                            .variantName
                        : ""}
                      {value.selectedVariant.variant[2] ? "-" : ""}
                      {value.selectedVariant.variant[2]
                        ? value.selectedVariant.variant[2].value
                        : ""}
                    </small>
                    {value.selectedVariant.variant[2] ? <br></br> : null}
                  </span>
                </Link>

                <div className=" justify-content-between pt-2 ">
                  <Link
                    to={{
                      pathname:
                        process.env.PUBLIC_URL +
                        "/product-details/" +
                        value.slug,
                    }}
                    className="col-6 my-auto"
                  >
                    <div
                      onClick={() => {
                        dispatch(productdetail(null));
                        dispatch(similarproduct([]));
                      }}
                      className="product-price pull-left d-flex justify-content-between "
                    >
                      <div
                        className="font-weight-bold p-0  "
                        style={{ fontSize: "" }}
                      >
                        <span className="w-100">
                          {" "}
                          <i className="fas fa-rupee-sign" /> {value.price}
                        </span>
                      </div>
                      <div
                        className="mx-0 cross p-0  "
                        style={{ fontWeight: "light", color: "#aba9a9" }}
                      >
                        {/* change mrp display */}
                        {/* <span>M.R.P ₹</span>     */}
                        {value.price !== value.mrp && (
                          <div className="mrp">
                            <span
                              className=" justify-content-between mrpWidth "
                              style={{ fontSize: "12px" }}
                            >
                              <span className="">M.R.P ₹</span> {value.mrp}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                  {value.stock === 0 ? (
                    <div className="col-12 px-0 py-1 pull-right p-2">
                      <span
                        className="btn btn-outline-primary btn-sm d-block px-0  rounded-pill  mx-auto"
                        style={{ fontSize: "10px", width: "80%" }}
                      >
                        Out Of Stock
                      </span>
                    </div>
                  ) : (
                    <div className="col-12 px-0 py-1 p-2">
                      <span
                        onClick={() => addToCart(value._id, addToast)}
                        className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill mx-auto cart1"
                        style={{
                          fontSize: "11px",
                          width: "80%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        Add to Cart
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <div>
          <img
            src="/assets/images/noproduct.png"
            alt=""
            style={{
              width: 220,
              height: 240,
              padding: "10px",
              marginLeft: "400px",
            }}
          />
          <div
            style={{
              width: 220,
              height: 240,
              padding: "10px",
              marginLeft: "435px",
            }}
          >
            No Products Found
          </div>
        </div>
      )}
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

export default ProductCard;

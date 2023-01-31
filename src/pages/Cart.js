import React, { useEffect, useState } from "react";
// import Layout from '../layout/LayoutTwo';
import "../style/css/custom.css";
import { useDispatch, useSelector } from "react-redux";
import loadjs from "loadjs";
import { useToasts } from "react-toast-notifications";
import { Link } from "react-router-dom";
import { updatecart, deletecart, smartbuy, emptycart } from "../actions/cart";
import {
  productslug,
  loadProductDetails,
  loadSimilarProducts,
} from "../actions/product";
import {
  allcategoryslug,
  allsubcategoryslug,
  allbrandslug,
  allhigherprice,
  alllowerprice,
  casepaginationall,
  allsorttype,
  allsortorder,
} from "../actions/product";
import { Redirect } from "react-router-dom";

const Cart = () => {
  const { CARTITEMS, CARTDETAIL } = useSelector((state) => state);
  // console.log("rjha----->",CARTITEMS,CARTDETAIL)
  // console.log("cardItems", CARTITEMS);
  const { addToast } = useToasts();
  const [checked1, setChecked1] = React.useState(false);
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {});
  });
  const dispatch = useDispatch();
  useEffect(() => {
    // dispatch(fetchcart())
  }, [dispatch]);
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/shopall?page=1`} />;
  }
  return (
    <div className="collapse sidebar-cart" id="sidebar-cart">
      <div className="sidebar-cart-content">
        <div className="d-flex align-items-center justify-content-between sidebar-cart-header">
          <div className="h5">My Cart</div>
          <div>
            <button
              className="close text-warning"
              type="button"
              data-toggle="collapse"
              data-target="#sidebar-cart"
              aria-expanded="false"
              aria-controls="sidebar-filter"
            >
              <span className="fas fa-times" />
            </button>
          </div>
        </div>

        <div className="sidebar-cart-body">
          {/*<div className="card">
            <div className="card-body p-0 position-relative">
              <div className="custom-control custom-checkbox">
                <input
                  checked={checked1}
                  onChange={() => {
                    if (checked1 === false) {
                      dispatch(smartbuy());
                    } else {
                      dispatch(emptycart());
                    }
                    setChecked1(!checked1);
                  }}
                  type="checkbox"
                  className="custom-checkbox-input"
                  id="smartbuy1"
                />
                <label
                  className="custom-checkbox-label text-dark"
                  htmlFor="smartbuy1"
                >
                  Smart Buy
                </label>
              </div>
              <div className="text-gray small pl-4">
                ( Your previous order will be added to the cart )
              </div>
            </div>
                </div> */}
          {CARTITEMS && CARTITEMS.length === 0 ? (
            <div className="sidebar-cart-body d-flex align-items-center justify-content-center full-height">
              <div className="card text-center">
                <div className="empty-cart-img">
                  <img
                    src="/assets/images/icons/empty-cart.png"
                    alt=""
                    className="img-cat"
                  />
                </div>
                <br />
                <div className="card-body">
                  <p className="empty-cart">Your Cart is Empty</p>
                  <p className="text-gray empty-cart-p">
                    You haven't added any toys item in your cart yet!
                  </p>
                  <br />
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
                    className="btn customButton btn-block mt-3 py-3"
                  >
                    Browse Products
                  </span>
                </div>
              </div>
            </div>
          ) : null}
          {CARTITEMS && CARTITEMS.length > 0 ? (
            <div className="card">
              <div className="text-dark h6">Items</div>
            </div>
          ) : null}

          <div className="product-items">
            {CARTITEMS && CARTITEMS.length > 0 ? (
              CARTITEMS.map((value, index) => {
                return (
                  <div className="card product">
                    <div className="row mx-0 align-items-center">
                      <div className="col-3 col-max-xxs-12 px-0 product-img">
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
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                dispatch(productslug(value.slug));
                                dispatch(loadProductDetails());

                                dispatch(loadSimilarProducts(value.slug));
                              }}
                              src={
                                value.selectedVariant &&
                                value.selectedVariant.imageUrls.length > 0
                                  ? value.selectedVariant.imageUrls[0].url
                                  : value.productCatalogue.imageUrls[0].url
                              }
                              alt=""
                              className="img-fluid"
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
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                dispatch(productslug(value.slug));
                                dispatch(loadProductDetails());

                                dispatch(loadSimilarProducts(value.slug));
                              }}
                              src="/assets/images/no-image.jpg"
                              alt=""
                              className="img-fluid"
                            />
                          </Link>
                        )}
                        {/* <img src="assets/images/product/roasted-cashew.png" alt="" className="img-fluid" /> */}
                      </div>

                      <div className="col col-max-xxs-12 flex-column justify-content-between pr-0">
                        <Link
                          to={{
                            pathname:
                              process.env.PUBLIC_URL +
                              "/product-details/" +
                              value.slug,
                          }}
                        >
                          <div
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                              dispatch(productslug(value.slug));
                              dispatch(loadProductDetails());

                              dispatch(loadSimilarProducts(value.slug));
                            }}
                            className="text-dark small font-weight-medium text-capitalize"
                          >
                            <span className="text-truncate2">
                              {value.productCatalogue.name}
                            </span>{" "}
                            <span className="text-gray d-block text-uppercase">
                              <small>
                                {" "}
                                {value.selectedVariant.variant[0]
                                  ? value.selectedVariant.variant[0]
                                      .parentVariant.variantName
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
                                    value.selectedVariant.variant[1]
                                      .parentVariant.variantName
                                  : ""}
                                {value.selectedVariant.variant[1] ? "-" : ""}
                                {value.selectedVariant.variant[1]
                                  ? value.selectedVariant.variant[1].value
                                  : ""}
                              </small>
                              {value.selectedVariant.variant[1] ? (
                                <br></br>
                              ) : null}
                              <small>
                                {" "}
                                {value.selectedVariant.variant[2]
                                  ? " " +
                                    value.selectedVariant.variant[2]
                                      .parentVariant.variantName
                                  : ""}
                                {value.selectedVariant.variant[2] ? "-" : ""}
                                {value.selectedVariant.variant[2]
                                  ? value.selectedVariant.variant[2].value
                                  : ""}
                              </small>
                              {value.selectedVariant.variant[2] ? (
                                <br></br>
                              ) : null}
                            </span>
                          </div>
                        </Link>

                        <div className="d-flex align-items-center justify-content-between product-quantity">
                          <div className="d-flex align-items-center">
                            <div className="input-group add-minus-item">
                              <div className="input-group-prepend mr-1">
                                <button
                                  onClick={() => {
                                    if (parseInt(value.quantity - 1) === 0)
                                      dispatch(deletecart(value._id, addToast));
                                    else
                                      dispatch(
                                        updatecart(
                                          value.productId,
                                          value.quantity - 1
                                        )
                                      );
                                  }}
                                  className="input-group-text minus-quantity active"
                                >
                                  <i className="fas fa-minus" />
                                </button>
                              </div>
                              <input
                                type="text"
                                className="form-control quantity-number"
                                value={value.quantity}
                              />
                              <div className="input-group-append ml-1">
                                <button
                                  onClick={() => {
                                    if (value.stock < value.quantity + 1) {
                                      alert(
                                        "You have added all available stock"
                                      );
                                      return 0;
                                    }
                                    dispatch(
                                      updatecart(
                                        value.productId,
                                        value.quantity + 1
                                      )
                                    );
                                  }}
                                  className="input-group-text add-quantity"
                                >
                                  <i className="fas fa-plus" />
                                </button>
                              </div>
                            </div>
                            <div className="px-2 text-gray actual-price ml-1 cart-price">
                              <span>X ₹</span>
                              <span className="unit-price">{value.price}</span>
                            </div>
                          </div>
                          <div className="product-price cart-price">
                            <span>₹</span>
                            <span className="per-unit-price">
                              {value.price * value.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div></div>
            )}
          </div>
          {/* <div className="coupon-apply card">
                  <p className="text-dark h6 mt-2">Coupon</p>
                  <div className="input-group input-group-lg border rounded inputs mt-3 mb-1">
                    <input type="text" className="form-control bg-none" placeholder="Type Coupon Code"  aria-describedby="basic-addon1" />
                    <div className="input-group-append">
                      <button type className="input-group-text font-weight-medium bg-none text-warning save-details">Apply</button>
                      <button type className="input-group-text font-weight-medium bg-none text-warning edit-details">Change</button>
                    </div>
                  </div>
                </div> */}
          {CARTITEMS && CARTITEMS.length > 0 && CARTDETAIL !== null ? (
            <div className="card pt-0 billing font-weight-medium">
              <div className="row justify-content-between align-items-center">
                <div className="col mt-2">Billing</div>
                {/* <div className="col-auto">
                      <div className="custom-control custom-checkbox">
                        <input type="checkbox" className="custom-checkbox-input" id="arjoi points" />
                        <label className="custom-checkbox-label text-dark" htmlFor="arjoi points">Use Toyvala Points</label>
                      </div>
                    </div> */}
              </div>
            </div>
          ) : null}
          {CARTITEMS && CARTITEMS.length > 0 && CARTDETAIL !== null ? (
            <>
              <div className="card py-2 billing-detail">
                <div className="d-flex justify-content-between py-2 billing-detail-bill">
                  <div>Sub Total</div>
                  <div>
                    <span>₹</span>
                    <span>{CARTDETAIL.sub_total?.toFixed(2)}</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between py-2 billing-detail-bill">
                  <div>Delivery Charges </div>
                  <div>
                    <span>₹</span>
                    <span>{CARTDETAIL.shippingCost?.toFixed(2)}</span>
                  </div>
                </div>
                {/* <div className="d-flex justify-content-between py-2 billing-detail-bill">
                    <div>Tax</div>
                    <div><span>₹</span><span>{CARTDETAIL.tax.toFixed(2)}</span></div>
                  </div> */}
                <div className="d-flex justify-content-between py-2 billing-detail-bill border-top">
                  <div>Total Payable</div>
                  {console.log("CARTDETAIL--->", CARTDETAIL)}
                  <div>
                    <span>₹</span>
                    <span>{CARTDETAIL.total?.toFixed(2)}</span>
                  </div>
                  {/* <div><span>₹</span><span>{CARTDETAIL.total.toFixed(2)}</span></div> */}
                </div>
              </div>
              <div className="card mt-3">
                <a
                  href="/checkout"
                  className="btn btn-primary btn-block py-3 proceed_to_pay"
                >
                  Proceed to Pay <span>₹</span>
                  <span>{CARTDETAIL.total?.toFixed(2)}</span>
                </a>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Cart;

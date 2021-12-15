import React, { useState, useRef } from "react";
// import shopList from '../wrapper/shop/ShopList';

import StarRatings from "react-star-ratings";
import "../style/css/custom.css";
import axiosauth from "../Api/axios-auth";
import { useDispatch } from "react-redux";

import { useToasts } from "react-toast-notifications";
import { confirmAlert } from "react-confirm-alert";

import { Link } from "react-router-dom";
import { productdetail, similarproduct } from "../actions/product";
const OrderItems = ({ items, load, orderId, createdOn }) => {
  const dispatch = useDispatch();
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
  const [i, seti] = useState(null);
  const [i1, seti1] = useState(null);

  const ratingChanged1 = (newRating) => {
    console.log("new Update Rating", newRating);
    if (newRating >= 1) {
      setUpdateRating({ ...updateRating, rating1: newRating });
    }
  };
  // eslint-disable-next-line
  const [updateRating, setUpdateRating] = useState({
    review1: "",
    rating1: 0,
  });
  const addReview = (id) => {
    if (updateRating.rating1 < 1) {
      addToast("Please give Rating", {
        appearance: "error",
        autoDismiss: true,
      });
      return 0;
    }
    let obj = {
      productId: id,

      rating: updateRating.rating1,
      review: updateRating.review1,
    };
    axiosauth
      .post("/products/add-review-rating", obj)
      .then((response) => {
        const res = JSON.parse(response.data);
        if (res.success === true) {
          addToast("Review Added Successfully", {
            appearance: "success",
            autoDismiss: true,
          });
          handleClick();
          seti1(null);
          load();
        } else {
          addToast(res.message, { appearance: "error", autoDismiss: true });

          console.log(res.message);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .then(() => {
        console.log("-----always executes");
      });
  };

  return (
    <div className="col-12">
      {items && items.length > 0 ? (
        items.map((value, index) => {
          const checkreturn = () => {
            var myDate = new Date(createdOn);

            //add a day to the date
            myDate.setDate(myDate.getDate() + value.productId.returnDays);
            if (new Date() > myDate) {
              return false;
            } else {
              return true;
            }
          };
          const handleChange = () => {
            if (value.productId.isReturnable === false) {
              addToast("Product not returnable", {
                appearance: "error",
                autoDismiss: true,
              });
              return 0;
            }
            confirmAlert({
              // title: 'Change Status',
              message: "Are you sure you want to Return this Product?",
              buttons: [
                {
                  label: "Yes",
                  onClick: () => {
                    let obj = {
                      orderId: orderId,
                      productId: value.productId ? value.productId._id : null,
                      returnStatus: "requested",
                      isReturn: true,
                    };

                    axiosauth
                      .post("/order/update-order-product", obj)
                      .then(async (response) => {
                        let res = JSON.parse(response.data);
                        if (res.success === true) {
                          addToast("Return Requested", {
                            appearance: "warning",
                            autoDismiss: true,
                          });
                          load();
                        } else {
                        }
                      })
                      .catch((error) => {
                        console.log(error);
                      });
                  },
                },
                {
                  label: "No",
                  onClick: () => console.log("Hello"),
                },
              ],
            });
          };

          return (
            <div className=" pt-3">
              <div className="card card-body border-0 bg-white p-0">
                <div className="row col-xl-11 px-0">
                  <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                    <div className="img-holder product-image d-flex">
                      {value.productId.delete === false ? (
                        <>
                          {" "}
                          {value.productId !== null &&
                          value.productId.productCatalogue !== null &&
                          (value.productId.productCatalogue.imageUrls[0] ||
                            value.productId.selectedVariant.imageUrls[0]) ? (
                            <Link
                              to={{
                                pathname:
                                  process.env.PUBLIC_URL +
                                  "/product-details/" +
                                  value.productId.slug,
                              }}
                            >
                              <img
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  dispatch(productdetail(null));
                                  dispatch(similarproduct([]));
                                }}
                                src={
                                  value.productId.selectedVariant &&
                                  value.productId.selectedVariant.imageUrls
                                    .length > 0
                                    ? value.productId.selectedVariant
                                        .imageUrls[0].url
                                    : value.productId.productCatalogue
                                        .imageUrls[0].url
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
                                  value.productId.slug,
                              }}
                            >
                              <img
                                style={{ cursor: "pointer" }}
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
                        </>
                      ) : (
                        <>
                          {" "}
                          {value.productId !== null &&
                          value.productId.productCatalogue !== null &&
                          (value.productId.productCatalogue.imageUrls[0] ||
                            value.productId.selectedVariant.imageUrls[0]) ? (
                            <img
                              src={
                                value.productId.selectedVariant &&
                                value.productId.selectedVariant.imageUrls
                                  .length > 0
                                  ? value.productId.selectedVariant.imageUrls[0]
                                      .url
                                  : value.productId.productCatalogue
                                      .imageUrls[0].url
                              }
                              alt=""
                              className="img-fluid w-100"
                            />
                          ) : (
                            <img
                              src="/assets/images/no-image.jpg"
                              alt=""
                              className="img-fluid w-100"
                            />
                          )}
                        </>
                      )}

                      {/* <img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /> */}
                    </div>
                  </div>
                  {value.productId.delete === false ? (
                    <>
                      {value.productId !== null ? (
                        <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                          <Link
                            to={{
                              pathname:
                                process.env.PUBLIC_URL +
                                "/product-details/" +
                                value.productId.slug,
                            }}
                          >
                            <div
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                dispatch(productdetail(null));
                                dispatch(similarproduct([]));
                              }}
                              className="col-12 text-right px-0 text-capitalize"
                            >
                              <p className="font-weight-medium mb-0 text-truncate2 pr-2">
                                {value.productId.productCatalogue.name}
                              </p>
                              <p className="text-gray">
                                <span className="text-gray d-block text-uppercase">
                                  {" "}
                                  <small>
                                    {value.productId.selectedVariant.variant[0]
                                      ? value.productId.selectedVariant
                                          .variant[0].parentVariant.variantName
                                      : ""}
                                    {value.productId.selectedVariant.variant[0]
                                      ? "-"
                                      : ""}
                                    {value.productId.selectedVariant.variant[0]
                                      ? value.productId.selectedVariant
                                          .variant[0].value
                                      : ""}
                                  </small>
                                  <br></br>
                                  <small>
                                    {value.productId.selectedVariant.variant[1]
                                      ? " " +
                                        value.productId.selectedVariant
                                          .variant[1].parentVariant.variantName
                                      : ""}
                                    {value.productId.selectedVariant.variant[1]
                                      ? "-"
                                      : ""}
                                    {value.productId.selectedVariant.variant[1]
                                      ? value.productId.selectedVariant
                                          .variant[1].value
                                      : ""}
                                  </small>
                                  {value.productId.selectedVariant
                                    .variant[1] ? (
                                    <br></br>
                                  ) : null}
                                  <small>
                                    {value.productId.selectedVariant.variant[2]
                                      ? " " +
                                        value.productId.selectedVariant
                                          .variant[2].parentVariant.variantName
                                      : ""}
                                    {value.productId.selectedVariant.variant[2]
                                      ? "-"
                                      : ""}
                                    {value.productId.selectedVariant.variant[2]
                                      ? value.productId.selectedVariant
                                          .variant[2].value
                                      : ""}
                                  </small>
                                  {value.productId.selectedVariant
                                    .variant[2] ? (
                                    <br></br>
                                  ) : null}
                                </span>
                              </p>
                            </div>
                          </Link>
                        </div>
                      ) : null}
                    </>
                  ) : (
                    <>
                      {value.productId !== null ? (
                        <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                          <div className="col-12 text-right px-0 text-capitalize">
                            <p className="font-weight-medium mb-0">
                              {value.productId.productCatalogue.name}
                            </p>
                            <p className="text-gray">
                              <span className="text-gray d-block text-uppercase">
                                {" "}
                                <small>
                                  {value.productId.selectedVariant.variant[0]
                                    ? value.productId.selectedVariant.variant[0]
                                        .parentVariant.variantName
                                    : ""}
                                  {value.productId.selectedVariant.variant[0]
                                    ? "-"
                                    : ""}
                                  {value.productId.selectedVariant.variant[0]
                                    ? value.productId.selectedVariant.variant[0]
                                        .value
                                    : ""}
                                </small>
                                <br></br>
                                <small>
                                  {value.productId.selectedVariant.variant[1]
                                    ? " " +
                                      value.productId.selectedVariant.variant[1]
                                        .parentVariant.variantName
                                    : ""}
                                  {value.productId.selectedVariant.variant[1]
                                    ? "-"
                                    : ""}
                                  {value.productId.selectedVariant.variant[1]
                                    ? value.productId.selectedVariant.variant[1]
                                        .value
                                    : ""}
                                </small>
                                {value.productId.selectedVariant.variant[1] ? (
                                  <br></br>
                                ) : null}
                                <small>
                                  {value.productId.selectedVariant.variant[2]
                                    ? " " +
                                      value.productId.selectedVariant.variant[2]
                                        .parentVariant.variantName
                                    : ""}
                                  {value.productId.selectedVariant.variant[2]
                                    ? "-"
                                    : ""}
                                  {value.productId.selectedVariant.variant[2]
                                    ? value.productId.selectedVariant.variant[2]
                                        .value
                                    : ""}
                                </small>
                                {value.productId.selectedVariant.variant[2] ? (
                                  <br></br>
                                ) : null}
                              </span>
                            </p>
                            <p style={{ color: "red" }}>
                              Currently Unavailable
                            </p>
                          </div>
                        </div>
                      ) : null}
                    </>
                  )}

                  <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center text-right">
                    <p
                      style={{ marginLeft: "8em" }}
                      className="font-weight-medium text-light-success "
                    >
                      ₹<span>{value.price}</span>
                      {"\n"}
                      <span className="text-gray ml-1">x </span>
                      {"\n"}
                      <span className="text-gray ">{value.quantity}</span>
                    </p>
                  </div>
                  <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                    <div style={{ marginLeft: "4em" }} className="mb-4 pb-2">
                      {/* {value.isCancelled===true&&value.isDelivered===false?"Cancelled":"" }
                                           {value.isCancelled===true&&value.isDelivered===false?"Cancelled":"" }
                                          Status:Ordered */}

                      {value.isReturn === false ? (
                        <>
                          {value.isCancelled === true ? (
                            <span className="isCancelled">Cancelled</span>
                          ) : value.isDelivered === true ? (
                            <span className="isDelivered">Delivered</span>
                          ) : value.isShipped === true ? (
                            <span className="isShipped">Shipped</span>
                          ) : (
                            <span className="isProgress">In Progress</span>
                          )}
                        </>
                      ) : null}

                      <br />
                      <br />
                      {value.isDelivered === true ? (
                        <>
                          {value.isReturn === false && checkreturn() ? (
                            <button
                              className="return-button btn btn-primary"
                              onClick={handleChange}
                            >
                              Return
                            </button>
                          ) : (
                            <>
                              <span>Return Status</span>
                              <br />
                              <span className="isReturn">
                                {value.returnStatus}
                              </span>
                              <br/>
                              <div
onClick={() => {
  window.location.href = value.invoiceLink;
}}
className="cancel-button btn-primary mt-4"
>
Download Invoice
</div>
                            </>
                          )}
                        </>
                      ) : null}
                    </div>
                  </div>
                  {value.productId !== null &&
                  value.productId.canReview === true &&
                  value.isDelivered === true &&
                  value.isReturn === false ? (
                    <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                      <button
                        onClick={() => seti1(index)}
                        className="btn btn-sm text-warning text-uppercase mb-3"
                        type="button"
                        data-toggle="collapse"
                        data-target="#view-detail1-review1"
                        aria-expanded="false"
                        aria-controls="view-detail1-review1"
                      >
                        WRITE A REVIEW
                      </button>
                    </div>
                  ) : null}
                  {value.productId !== null &&
                  value.productId.canReview === false &&
                  value.isDelivered === true &&
                  value.isReturn === false ? (
                    <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                      <button
                        onClick={() => {
                          if (i === null) {
                            seti(index);
                          } else {
                            seti(null);
                          }
                        }}
                        className="btn btn-sm text-warning text-uppercase mb-3"
                        type="button"
                      >
                        View Review
                      </button>{" "}
                    </div>
                  ) : null}
                </div>
                <div
                  style={{ display: i1 === index ? "" : "none" }}
                  className="row"
                >
                  <div className="col-12">
                    <div className="col">
                      <div className="collapse" id="view-detail1-review1">
                        <form onSubmit={(e) => e.preventDefault()} action>
                          <div className="row">
                            <div className="star-box ml-4">
                              {/* <span>Your rating:</span> */}
                              <div className="ratting-star">
                                {/* <ReactStars
                                            count={5}
                                            value={updateRating.rating1}
                                            onChange={ratingChanged1}
                                            size={24}
                                            activeColor="#ffd700"
                                          /> */}
                                <StarRatings
                                  rating={updateRating.rating1}
                                  starRatedColor="#ffd700"
                                  starHoverColor="#ffd700"
                                  starDimension="40px"
                                  starSpacing="15px"
                                  changeRating={ratingChanged1}
                                  numberOfStars={5}
                                  name="rating"
                                />
                              </div>
                            </div>
                          </div>
                          <textarea
                            value={updateRating.review1}
                            onChange={(e) =>
                              setUpdateRating({
                                ...updateRating,
                                review1: e.target.value,
                              })
                            }
                            name
                            id
                            rows={2}
                            className="form-control bg-light-gray border-0 mt-3"
                            placeholder="Write a Review..."
                            defaultValue={""}
                          />
                          <div className="text-right col-12">
                            <button
                              onClick={() => {
                                setUpdateRating({
                                  ...updateRating,
                                  rating1: 0,
                                  review1: "",
                                });
                                seti1(null);
                              }}
                              data-toggle="collapse"
                              data-target="#view-detail1-review1"
                              aria-expanded="false"
                              aria-controls="view-detail1-review1"
                              className="btn btn-sm my-3 btn-outline-primary mr-2"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() =>
                                addReview(value.productId.productId)
                              }
                              className="btn btn-sm my-3 btn-primary"
                            >
                              Submit
                            </button>
                            <button
                              ref={myRefname}
                              style={{ display: "none" }}
                              data-toggle="collapse"
                              data-target="#view-detail1-review1"
                              aria-expanded="false"
                              aria-controls="view-detail1-review1"
                              className="btn btn-sm my-3 btn-primary"
                            >
                              Submit
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>

                {i === index ? (
                  <div className="row">
                    <div className="col-12">
                      <div className="col">
                        <div>
                          <div className="row">
                            <div className="star-box ml-4">
                              {/* <span>Your rating:</span> */}
                              <div className="ratting-star">
                                {/* <ReactStars
                                            count={5}
                                            value={value.productId.rating}
                                           
                                            size={24}
                                            activeColor="#ffd700"
                                          /> */}
                                <StarRatings
                                  rating={value.productId.rating}
                                  starRatedColor="#ffd700"
                                  starHoverColor="#ffd700"
                                  // changeRating={ratingChanged1}
                                  starDimension="40px"
                                  starSpacing="15px"
                                  numberOfStars={5}
                                  name="rating"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="row">
                            <span className="ml-4">Your review: </span>

                            <p>{value.productId.review}</p>
                          </div>
                          <div className="row ">
                            <button
                              onClick={() => seti(null)}
                              className="btn btn-sm my-3 btn-outline-primary ml-4"
                            >
                              Ok
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default OrderItems;

import React, { useState } from "react";
// import shopList from '../wrapper/shop/ShopList';
import axiosauth from "../Api/axios-auth";
import "../style/css/custom.css";
import { useSelector } from "react-redux";
import { confirmAlert } from "react-confirm-alert";
import { useToasts } from "react-toast-notifications";
// import '../style/scss/custom.scss'
import OrderItems from "./OrderItems";
import { Redirect } from "react-router-dom";
import { useDispatch } from "react-redux";
import { reorder, fetchcartsreorder } from "../actions/cart";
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

const OrderHistory = ({ orders, load }) => {
  const { ACTIVEACCOUNT } = useSelector((state) => state);
  const [redirect, setRedirect] = useState(false);
  const dispatch = useDispatch();
  const [redirect1, setRedirect1] = useState(false);
  const { addToast } = useToasts();

  const [i, seti] = useState(null);
  const showDate = (data) => {
    var d = new Date(data);
    var date = d.getDate();
    var months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "June",
      "July",
      "Aug",
      "Sept",
      "Oct",
      "Nov",
      "Dec",
    ];
    var month = d.getMonth(); // Since getMonth() returns month from 0-11 not 1-12
    var year = d.getFullYear();
    var dateStr = date + " " + months[month] + " " + year;
    // var res =
    return dateStr;
  };
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/reorder`} />;
  }
  if (redirect1 === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/shopall?page=1`} />;
  }
  return (
    <div
      className={
        ACTIVEACCOUNT === "myOrder"
          ? "tab-pane fade h-100 show active"
          : "tab-pane fade h-100"
      }
      id="order-history"
      role="tabpanel"
      aria-labelledby="order-history-tab"
    >
      <div className="h-100 d-none">
        <div className="text-center h-100 d-flex justify-content-center align-items-center">
          <div className="card-body">
            <h5 className="mb-4">You have not ordered any product</h5>
            <a href="/" type="button" className="btn btn-primary my-3">
              Order Now
            </a>
          </div>
        </div>
      </div>
      <div className="w-100">
        <div className="row mx-0 border  history-card-holder">
          {orders && orders.length > 0 ? (
            <div className="history-card col-12 px-0">
              <div className="card border-bottom border-top-0 border-left-0 border-right-0 g-none mx-auto">
                <div className="card-body ">
                  <div className="row justify-content-sm-between text-center table-responsive">
                    <table class="table">
                      <thead>
                        <tr>
                          <th className=" font-weight-medium">Order Id</th>
                          <th className=" font-weight-medium">Date</th>
                          <th className=" font-weight-medium">Order Total</th>
                          <th className=" font-weight-medium">Discount</th>
                          <th className=" font-weight-medium">Status</th>
                          <th className=" font-weight-medium">Action</th>
                          <th className=" font-weight-medium  ml-2">REORDER</th>
                        </tr>
                      </thead>
                      {orders && orders.length > 0 ? (
                        orders.map((value, index) => {
                          console.log(value.orderStatus, "orderValue");
                          const handleChange = () => {
                            confirmAlert({
                              // title: 'Change Status',
                              message:
                                "Are you sure you want to Cancel this Order?",
                              buttons: [
                                {
                                  label: "Yes",
                                  onClick: () => {
                                    let obj = {
                                      orderId: value.orderId,
                                      isCancelled: true,
                                    };

                                    console.log("Cancel===>", obj);

                                    axiosauth
                                      .post("/order/update-orders", obj)
                                      .then(async (response) => {
                                        let res = JSON.parse(response.data);
                                        console.log(res, "dataResponse");
                                        if (res.success === true) {
                                          addToast("Order Cancelled", {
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
                            <>
                              <tbody>
                                <tr>
                                  <td className="">{value.orderId}</td>
                                  <td className="text-nowrap">
                                    {showDate(value.createdOn)}
                                  </td>
                                  <td className="col">
                                    Rs.{value.total.toFixed(2)}
                                  </td>

                                  <div className="col">
                                    Rs.{value.voucherCash.toFixed(2)}
                                  </div>
                                  <td className="col">
                                    {value.isCancelled === true ? (
                                      <span className="isCancelled">
                                        Cancelled
                                      </span>
                                    ) : value.isDelivered === true ? (
                                      <>
                                        <div className="isDelivered">
                                          Delivered
                                        </div>
                                        {/* <div
                                onClick={() => {
                                  window.location.href = value.invoiceLink;
                                }}
                                className="cancel-button btn-primary mt-4"
                              >
                                Download Invoice
                              </div> */}
                                      </>
                                    ) : value.isShipped === true ? (
                                      <span className="isShipped">Shipped</span>
                                    ) : (
                                      <span className="isProgress d-block mb-2">
                                        {value?.orderStatus}
                                      </span>
                                    )}

                                    {/* <br className="mb-2"/> */}

                                    {value.isDelivered === false &&
                                    value.isCancelled === false &&
                                    value.products.findIndex(
                                      (x) => x.isShipped === true
                                    ) === -1 ? (
                                      <span
                                        onClick={handleChange}
                                        className="cancel-button btn-primary mt-4"
                                      >
                                        Cancel
                                      </span>
                                    ) : null}
                                  </td>
                                  <td className="col">
                                    <div className="btn btn-group btn-drop p-0 ml-sm-3">
                                      {/* eslint-disable-next-line */}
                                      <button
                                        onClick={() => {
                                          if (i === index) {
                                            seti(null);
                                          } else {
                                            seti(index);
                                          }
                                        }}
                                        type="button"
                                        className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0"
                                        data-toggle="collapse"
                                        href="#view-detail1"
                                        role="button"
                                        aria-expanded="false"
                                        aria-controls="view-detail1"
                                      >
                                        <span className="name">VIEW ITEMS</span>
                                      </button>
                                    </div>
                                  </td>
                                  {(value.products.findIndex(
                                    (x) => x.productId.delete === true
                                  ) === -1 &&
                                    value.isDelivered === true) ||
                                  (value.products.findIndex(
                                    (x) => x.productId.delete === true
                                  ) === -1 &&
                                    value.isCancelled === true) ? (
                                    <td className="col text-primary ml-2">
                                      <button
                                        onClick={() => {
                                          dispatch(reorder(value.orderId));
                                          // dispatch(reordercart())
                                          let obj = {
                                            orderId: value.orderId,
                                          };
                                          axiosauth
                                            .post(
                                              "/products/re-order-cart",
                                              obj
                                            )
                                            .then((response) => {
                                              const res = JSON.parse(
                                                response.data
                                              );
                                              if (res.status === true) {
                                                dispatch(
                                                  fetchcartsreorder(
                                                    res.cart_details
                                                  )
                                                );
                                                // dispatch(fetchcartdetail(res.cart_details))
                                                setRedirect(true);
                                              } else {
                                                addToast(res.message, {
                                                  appearance: "error",
                                                  autoDismiss: true,
                                                });
                                                console.log(res.message);
                                              }
                                            })
                                            .catch((error) => {
                                              console.log(error);
                                            })
                                            .then(() => {
                                              console.log(
                                                "-----always executes"
                                              );
                                            });
                                        }}
                                        className="text-primary"
                                        style={{
                                          cursor: "pointer",
                                          padding: 0,
                                          border: "none",
                                          background: "none",
                                        }}
                                      >
                                        REORDER
                                      </button>
                                    </td>
                                  ) : (
                                    <td className="col text-primary">
                                      <button
                                        onClick={() => {
                                          if (
                                            value.isDelivered === false ||
                                            value.isCancelled === false
                                          ) {
                                            addToast(
                                              "You can reorder once your order is delivered or cancelled",
                                              {
                                                appearance: "error",
                                                autoDismiss: true,
                                              }
                                            );
                                            return;
                                          }
                                          let count = 0;
                                          for (
                                            var i = 0;
                                            i < value.products.length;
                                            i++
                                          ) {
                                            if (
                                              value.products[i].productId
                                                .delete === true
                                            ) {
                                              count++;
                                            }
                                          }
                                          if (count === 1) {
                                            let txt =
                                              count +
                                              " Product is currently unavailable";
                                            addToast(txt, {
                                              appearance: "error",
                                              autoDismiss: true,
                                            });
                                          } else {
                                            let txt =
                                              count +
                                              " Products is currently unavailable";
                                            addToast(txt, {
                                              appearance: "error",
                                              autoDismiss: true,
                                            });
                                          }
                                        }}
                                        style={{
                                          cursor: "pointer",
                                          padding: 0,
                                          border: "none",
                                          background: "none",
                                        }}
                                        className="text-primary"
                                      >
                                        REORDER
                                      </button>
                                    </td>
                                  )}
                                </tr>
                              </tbody>
                              {i === index ? (
                                <OrderItems
                                  load={load}
                                  items={value.products}
                                  createdOn={value.createdOn}
                                  orderId={value.orderId}
                                  orderStatus={value?.orderStatus}
                                />
                              ) : null}
                              {
                                //orderitems}
                              }
                            </>
                          );
                        })
                      ) : (
                        <div>
                          <div className="card-body">
                            <p className="text-gray">
                              You have not placed any order yet.{" "}
                              <span
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  dispatch(allcategoryslug(null));
                                  dispatch(allsubcategoryslug(null));
                                  dispatch(allbrandslug(null));
                                  dispatch(allhigherprice(1000000));
                                  dispatch(alllowerprice(0));
                                  dispatch(casepaginationall(1));

                                  dispatch(allsorttype(null));
                                  dispatch(allsortorder(1));
                                  setRedirect1(true);
                                }}
                                href="/"
                                className="text-warning"
                              >
                                Start Shopping!
                              </span>
                            </p>
                          </div>
                        </div>
                      )}
                    </table>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;

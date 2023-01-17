import React, { useEffect, useState } from "react";
// import shopList from '../wrapper/shop/ShopList';
import "../style/css/plugins.css";
import axiosauth from "../Api/axios-auth";
import "../style/css/custom.css";
import { confirmAlert } from "react-confirm-alert";
// import '../style/scss/custom.scss'
import loadjs from "loadjs";

import md5 from "md5";
import { useToasts } from "react-toast-notifications";
import axios from "../Api/axios-auth";
import { useDispatch, useSelector } from "react-redux";
import { updateprofile, updateusername } from "../actions/address";
import { reorder, fetchcartsreorder } from "../actions/cart";
import { Redirect, Link } from "react-router-dom";
import { productdetail, similarproduct } from "../actions/product";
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

const Account = ({ order, load1 }) => {
  const dispatch = useDispatch();
  const { LOADPROFILE, ACTIVEACCOUNT } = useSelector((state) => state);
  const [redirect, setRedirect] = useState(false);
  const [redirect1, setRedirect1] = React.useState(false);

  console.log("orderdd", LOADPROFILE);
  const [resetpassword, setResetPassword] = useState({
    OldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const { addToast } = useToasts();
  const [profile, setprofile] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    username: "",
  });
  const { OldPassword, newPassword, confirmPassword } = resetpassword;

  const handleChange = (name) => (event) => {
    setResetPassword({
      ...resetpassword,
      error: false,
      [name]: event.target.value,
    });
  };
  const handleChange1 = (name) => (event) => {
    if (event.target.value.trim() !== "") {
      setprofile({ ...profile, error: false, [name]: event.target.value });
    } else {
      setprofile({
        firstName: ""
      });
    }
  };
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
  const handleSubmit = (event) => {
    event.preventDefault();
    setResetPassword({ ...resetpassword, error: false, loading: true });
    if (newPassword.toString() !== confirmPassword.toString()) {
      addToast("Password do not match", {
        appearance: "error",
        autoDismiss: true,
      });
    } else if (newPassword.length < 6) {
      addToast("Password too short", {
        appearance: "error",
        autoDismiss: true,
      });
    } else {
      let obj = {
        oldPassword: md5(OldPassword),
        password: md5(newPassword),
      };
      axios
        .post("/profile/set-new-password", obj)
        .then((response) => {
          let res = JSON.parse(response.data);

          if (res.success === true) {
            addToast("Password Reset Successful", {
              appearance: "success",
              autoDismiss: true,
            });
          } else {
            addToast(res.message, { appearance: "error", autoDismiss: true });
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .then(() => {
          console.log("-----always executes");
        });
    }
  };

  useEffect(() => {
    loadjs("/assets/js/jquery.min.js", function () {
      loadjs("/assets/js/myaccount.js", function () { });
    });
  }, []);
  useEffect(() => {
    setprofile({
      firstName: LOADPROFILE.firstName + " " + LOADPROFILE.lastName,
      lastName: LOADPROFILE.lastName,
      bio: LOADPROFILE.bio,
      username: LOADPROFILE.username,
    });
  }, [LOADPROFILE]);

  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/reorder`} />;
  }

  if (redirect1 === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/shopall?page=1`} />;
  }
  const handleChangeStatus = () => {
    confirmAlert({
      // title: 'Change Status',
      message: "Are you sure you want to Cancel this Order?",
      buttons: [
        {
          label: "Yes",
          onClick: () => {
            let obj = {
              orderId: order.orderId,
              isCancelled: true,
            };

            console.log("Cancel===>", obj);

            axiosauth
              .post("/order/update-orders", obj)
              .then(async (response) => {
                let res = JSON.parse(response.data);
                if (res.success === true) {
                  addToast("Order Cancelled", {
                    appearance: "warning",
                    autoDismiss: true,
                  });
                  load1();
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
    <div
      className={
        ACTIVEACCOUNT === "myAccount"
          ? "tab-pane fade show active"
          : "tab-pane fade "
      }
      id="my-account"
      role="tabpanel"
      aria-labelledby="my-account-tab"
    >
      <div className="details" id="user-details">
        <div className="row">
          <div className="form-group col-auto order-max-xs-2">
            <div className="input-group input-group-lg disabled-true inputs user-name">
              <input
                onChange={handleChange1("firstName")}
                required={true}
                type="text"
                className="form-control bg-none p-0"
                value={profile.firstName}
                size={14}
                aria-describedby="basic-addon1"
              />
              <div className="input-group-append">
                <button
                  type
                  className="bg-none pb-1 border-0 text-danger save-details cancel  action-icon"
                >
                  {/* <i className="ti-close" /> */}
                  <i class="fa fa-times"></i>
                </button>

                <button
                  onClick={() => {
                    if (profile.firstName === "") {
                      addToast("Please Enter Your Name", {
                        appearance: "warning",
                        autoDismiss: true,
                      });
                      setprofile({
                        firstName:
                          LOADPROFILE.firstName + " " + LOADPROFILE.lastName,
                        lastName: LOADPROFILE.lastName,
                        bio: LOADPROFILE.bio,
                        username: LOADPROFILE.username,
                      });
                      return;
                    }
                    if (/^[A-Za-z ]*$/.test(profile.firstName) === false) {
                      addToast("Please Enter Valid Name", {
                        appearance: "warning",
                        autoDismiss: true,
                      });
                      setprofile({
                        firstName:
                          LOADPROFILE.firstName + " " + LOADPROFILE.lastName,
                        lastName: LOADPROFILE.lastName,
                        bio: LOADPROFILE.bio,
                        username: LOADPROFILE.username,
                      });
                      return;
                    }
                    let obj = {
                      firstName: profile.firstName,
                      lastName: "",
                      bio: LOADPROFILE.bio,
                    };
                    dispatch(updateprofile(obj, addToast));
                  }}
                  type
                  className="bg-none pb-1 border-0 text-success save-details  action-icon"
                >
                  {/* <i className="ti-check" /> */}
                  <i class="fas fa-check"></i>
                </button>
                <button
                  type
                  className="bg-none pb-1 border-0 text-warning edit-details"
                >
                  <i className="fas fa-edit edit-button" />
                </button>
              </div>
            </div>
          </div>
          <div className="col-sm col-max-xs-12 text-right order-max-xs-1">
            <button
              className="btn pt-0 pr-0 reset-password"
              data-target="#reset-password"
              data-target-dismis="#user-details"
            >
              <span className="text-warning">Reset Password</span>
            </button>
          </div>
        </div>
        <div className="row">
          <div className="form-group mb-0 col-auto">
            <div className="input-group user-phone inputs disabled-true pl-1 mb-3">
              <div className="input-group-prepend">
                <span className="input-group-text bg-none p-0 pr-2">
                  <i className="fas fa-mobile-alt" />
                </span>
              </div>
              <input
                type="tel"
                className="form-control bg-none p-0"
                value={LOADPROFILE.mobile}
                maxLength={13}
                size={12}
              />
              <div className="input-group-append">
                <button
                  className="input-group-text bg-none pb-1 pl-2 p-0 text-warning"
                  data-target="#add-mobile-number-modal"
                  data-toggle="modal"
                  aria-expanded="false"
                  aria-controls="add-mobile-number-modal-title"
                >
                  <i className="fas fa-edit" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="form-group col-12">
            <div className="input-group user-email inputs disabled-true pl-1 mb-3">
              <div className="input-group-prepend">
                <span className="input-group-text bg-none p-0 pr-2">
                  <i className="fas fa-envelope" />
                </span>
              </div>
              <input
                type="email"
                className="form-control bg-none p-0"
                value={LOADPROFILE.userEmail}
              />
            </div>
          </div>
        </div>
        <label className="d-flex align-items-center">
          <span>Username</span>{" "}
        </label>

        <div className="row">
          <div className="form-group col-auto order-max-xs-2">
            <div className="input-group input-group-lg disabled-true inputs user-name">
              <input
                onChange={handleChange1("username")}
                required={true}
                type="text"
                className="form-control bg-none p-0"
                value={profile.username}
                size={14}
                aria-describedby="basic-addon1"
              />
              <div className="input-group-append">
                <button
                  type
                  className="bg-none pb-1 border-0 text-danger save-details cancel  action-icon"
                >
                  {/* <i className="ti-close" /> */}
                  <i class="fa fa-times"></i>
                </button>

                <button
                  onClick={() => {
                    // if (variantForm.variantName.trim() !== ""){
                    if (profile.username.trim() !== "") {
                      addToast(" Username is Updated", {
                        appearance: "warning",
                        autoDismiss: true,
                      });
                      return;
                    }

                    let obj = { username: profile.username };
                    dispatch(updateusername(obj, addToast));
                  }}
                  type
                  className="bg-none pb-1 border-0 text-success save-details  action-icon"
                >
                  {/* <i className="ti-check" /> */}
                  <i class="fas fa-check"></i>
                </button>
                <button
                  type
                  className="bg-none pb-1 border-0 text-warning edit-details"
                >
                  <i className="fas fa-edit edit-button" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="form-group col-12 inputs disabled-true user-bio">
            <label className="d-flex align-items-center">
              <span>Bio</span>
              <button
                type
                className="bg-none pb-1 border-0 text-danger save-details cancel  action-icon"
              >
                {/* <i className="ti-close" /> */}
                <i class="fa fa-times"></i>
              </button>
              <button
                onClick={() => {
                  if (profile.bio === "") {
                    addToast("Please Enter Bio", {
                      appearance: "warning",
                      autoDismiss: true,
                    });
                    setprofile({ ...profile, bio: LOADPROFILE.bio });
                    return 0;
                  }
                  let obj = {
                    firstName: LOADPROFILE.firstName,
                    bio: profile.bio,
                  };
                  dispatch(updateprofile(obj, addToast));
                }}
                type
                className="bg-none pb-1 border-0 text-success save-details  action-icon"
              >
                {/* <i className="ti-check" /> */}
                <i class="fas fa-check"></i>
              </button>
              <button
                type
                className="bg-none pb-1 border-0 text-warning edit-details"
              >
                <i className="fas fa-edit" />
              </button>
            </label>
            <textarea
              onChange={handleChange1("bio")}
              className="form-control bg-none px-4"
              rows={3}
              value={profile.bio}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-12 mb-3 pt-3">
            <div className="card">
              <div className="card-header bg-light-gray border-bottom-0">
                Current Order
              </div>
              {order === undefined ? (
                <div className="card-body">
                  <p className="text-gray">
                    You have not placed any order yet.{" "}
                    <span style={{
                      cursor: "pointer"
                    }}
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
                      className="text-warning"
                    >
                      Start Shopping!
                    </span>
                  </p>
                </div>
              ) : null}
              <div className="w-100">
                {order && order !== undefined ? (
                  <div className="row mx-0 border  history-card-holder">
                    <div className="history-card col-12 px-0">
                      <div className="card border-bottom border-top-0 border-left-0 border-right-0 g-none mx-auto">
                        <div className="card-body ">
                          <div className="row justify-content-sm-between text-center table-responsive">
                            <table className="table">
                              <thead>
                                <tr>
                                  <th className=" font-weight-medium">
                                    Order Id
                                  </th>
                                  <th className=" font-weight-medium">Date</th>
                                  <th className=" font-weight-medium">
                                    Order Total
                                  </th>

                                  <th className=" font-weight-medium">Status</th>

                                  <th className=" font-weight-medium">Action</th>
                                  <th className=" font-weight-medium ml-2">
                                    REORDER
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                              <tr>
                                <td className="">{order.orderId}</td>
                                <td className="text-nowrap ">
                                  {showDate(order.createdOn)}
                                </td>
                                <td className="">
                                  {/* Rs.{order.amount} */}
                                  Rs.{order.total}
                                </td>

                                <td className="">
                                  {order.isCancelled === true ? (
                                    <span className="isCancelled">Cancelled</span>
                                  ) : order.isDelivered === true ? (
                                    <>
                                      <div className="isDelivered">Delivered</div>
                                      <div
                                        onClick={() => {
                                          window.location.href = order.invoiceLink;
                                        }}
                                        className="cancel-button btn-primary mt-4"
                                      >
                                        Download Invoice
                                      </div>
                                    </>
                                  ) : order.isShipped === true ? (
                                    <span className="isShipped">Shipped</span>
                                  ) : (
                                    <span className="isProgress">
                                      In Progress check 1
                                    </span>
                                  )}

                                  <br />

                                  {order.isDelivered === false &&
                                    order.isCancelled === false &&
                                    order.products.findIndex(
                                      (x) => x.isShipped === true
                                    ) === -1 ? (
                                    <span
                                      onClick={handleChangeStatus}
                                      className="cancel-button btn-primary"
                                    >
                                      Cancel
                                    </span>
                                  ) : null}
                                </td>

                                <td className="">
                                  <div className="btn btn-group btn-drop p-0 ml-sm-3">
                                    {/* eslint-disable-next-line */}
                                    <button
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
                                {order.products.findIndex(
                                  (x) => x.productId.delete === true
                                ) === -1 ? (
                                  <td className=" text-primary">
                                    <button
                                      onClick={() => {
                                        dispatch(reorder(order.orderId));
                                        let obj = {
                                          orderId: order.orderId,
                                        };
                                        axiosauth
                                          .post("/products/re-order-cart", obj)
                                          .then((response) => {
                                            const res = JSON.parse(response.data);
                                            if (res.status === true) {
                                              dispatch(
                                                fetchcartsreorder(res.cart_details)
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
                                            console.log("-----always executes");
                                          });
                                        // dispatch(reordercart())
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
                                ) : (
                                  <td className=" text-primary">
                                    <button
                                      onClick={() => {
                                        let count = 0;
                                        for (
                                          var i = 0;
                                          i < order.products.length;
                                          i++
                                        ) {
                                          if (
                                            order.products[i].productId.delete ===
                                            true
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
                              </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="history-card col-12 px-0">
                      <div className="card border-0 bg-none mx-auto">
                        <div className="card-body">
                          {/* <p className="text-gray">You have not placed any order yet. <a href="/" className="text-warning">Start Shopping!</a></p> */}
                          <div className="row justify-content-sm-between  text-center">
                        
                                
                              
                            
                            

                                {order.products && order.products.length > 0 ? (
                                  order.products.map((value, index) => {
                                    const checkreturn = () => {
                                      var myDate = new Date(order.createdOn);

                                      //add a day to the date
                                      myDate.setDate(
                                        myDate.getDate() +
                                        value.productId.returnDays
                                      );
                                      if (new Date() > myDate) {
                                        return false;
                                      } else {
                                        return true;
                                      }
                                    };

                                    const handleChangeRetuen = () => {
                                      if (value.productId.isReturnable === false) {
                                        addToast("Product not returnable", {
                                          appearance: "error",
                                          autoDismiss: true,
                                        });
                                        return 0;
                                      }
                                      confirmAlert({
                                        // title: 'Change Status',
                                        message:
                                          "Are you sure you want to Return this Product?",
                                        buttons: [
                                          {
                                            label: "Yes",
                                            onClick: () => {
                                              let obj = {
                                                orderId: order.orderId,
                                                productId: value.productId
                                                  ? value.productId._id
                                                  : null,
                                                returnStatus: "requested",
                                                isReturn: true,
                                              };

                                              axiosauth
                                                .post(
                                                  "/order/update-order-product",
                                                  obj
                                                )
                                                .then(async (response) => {
                                                  let res = JSON.parse(
                                                    response.data
                                                  );
                                                  if (res.success === true) {
                                                    addToast("Return Requested", {
                                                      appearance: "warning",
                                                      autoDismiss: true,
                                                    });
                                                    load1();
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
                                      <div className="col-12" key={index}>
                                        <div
                                          className="collapse pt-3"
                                          id="view-detail1"
                                        >
                                          <div className="card card-body border-0 bg-white p-0">
                                            <div className="row col-xl-11 px-0">
                                              <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                                                <div className="img-holder product-image d-flex">
                                                  {value.productId.delete ===
                                                    false ? (
                                                    <>
                                                      {" "}
                                                      {value.productId !== null &&
                                                        value.productId
                                                          .productCatalogue !==
                                                        null &&
                                                        (value.productId
                                                          .productCatalogue
                                                          .imageUrls[0] ||
                                                          value.productId
                                                            .selectedVariant
                                                            .imageUrls[0]) ? (
                                                        <Link
                                                          to={{
                                                            pathname:
                                                              process.env
                                                                .PUBLIC_URL +
                                                              "/product-details/" +
                                                              value.productId.slug,
                                                          }}
                                                        >
                                                          <img
                                                            style={{
                                                              cursor: "pointer",
                                                            }}
                                                            onClick={() => {
                                                              dispatch(
                                                                productdetail(null)
                                                              );
                                                              dispatch(
                                                                similarproduct([])
                                                              );
                                                            }}
                                                            src={
                                                              value.productId
                                                                .selectedVariant &&
                                                                value.productId
                                                                  .selectedVariant
                                                                  .imageUrls.length >
                                                                0
                                                                ? value.productId
                                                                  .selectedVariant
                                                                  .imageUrls[0]
                                                                  .url
                                                                : value.productId
                                                                  .productCatalogue
                                                                  .imageUrls[0]
                                                                  .url
                                                            }
                                                            alt=""
                                                            className="img-fluid w-100"
                                                          />
                                                        </Link>
                                                      ) : (
                                                        <Link
                                                          to={{
                                                            pathname:
                                                              process.env
                                                                .PUBLIC_URL +
                                                              "/product-details/" +
                                                              value.productId.slug,
                                                          }}
                                                        >
                                                          <img
                                                            style={{
                                                              cursor: "pointer",
                                                            }}
                                                            onClick={() => {
                                                              dispatch(
                                                                productdetail(null)
                                                              );
                                                              dispatch(
                                                                similarproduct([])
                                                              );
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
                                                        value.productId
                                                          .productCatalogue !==
                                                        null &&
                                                        (value.productId
                                                          .productCatalogue
                                                          .imageUrls[0] ||
                                                          value.productId
                                                            .selectedVariant
                                                            .imageUrls[0]) ? (
                                                        <img
                                                          src={
                                                            value.productId
                                                              .selectedVariant &&
                                                              value.productId
                                                                .selectedVariant
                                                                .imageUrls.length > 0
                                                              ? value.productId
                                                                .selectedVariant
                                                                .imageUrls[0].url
                                                              : value.productId
                                                                .productCatalogue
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
                                                        className=""
                                                        to={{
                                                          pathname:
                                                            process.env.PUBLIC_URL +
                                                            "/product-details/" +
                                                            value.productId.slug,
                                                        }}
                                                      >
                                                        <div
                                                          style={{
                                                            cursor: "pointer",
                                                          }}
                                                          onClick={() => {
                                                            dispatch(
                                                              productdetail(null)
                                                            );
                                                            dispatch(
                                                              similarproduct([])
                                                            );
                                                          }}
                                                          className="col-12 text-right px-0 text-capitalize"
                                                        >
                                                          <p className="font-weight-medium mb-0 text-truncate2 pr-2">
                                                            {
                                                              value.productId
                                                                .productCatalogue
                                                                .name
                                                            }
                                                          </p>
                                                          <p className="text-gray">
                                                            <span className="text-gray d-block text-uppercase">
                                                              {" "}
                                                              <small>
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[0]
                                                                  ? value.productId
                                                                    .selectedVariant
                                                                    .variant[0]
                                                                    .parentVariant
                                                                    .variantName
                                                                  : ""}
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[0]
                                                                  ? "-"
                                                                  : ""}
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[0]
                                                                  ? value.productId
                                                                    .selectedVariant
                                                                    .variant[0]
                                                                    .value
                                                                  : ""}
                                                              </small>
                                                              <br></br>
                                                              <small>
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[1]
                                                                  ? " " +
                                                                  value.productId
                                                                    .selectedVariant
                                                                    .variant[1]
                                                                    .parentVariant
                                                                    .variantName
                                                                  : ""}
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[1]
                                                                  ? "-"
                                                                  : ""}
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[1]
                                                                  ? value.productId
                                                                    .selectedVariant
                                                                    .variant[1]
                                                                    .value
                                                                  : ""}
                                                              </small>
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[1] ? (
                                                                <br></br>
                                                              ) : null}
                                                              <small>
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[2]
                                                                  ? " " +
                                                                  value.productId
                                                                    .selectedVariant
                                                                    .variant[2]
                                                                    .parentVariant
                                                                    .variantName
                                                                  : ""}
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[2]
                                                                  ? "-"
                                                                  : ""}
                                                                {value.productId
                                                                  .selectedVariant
                                                                  .variant[2]
                                                                  ? value.productId
                                                                    .selectedVariant
                                                                    .variant[2]
                                                                    .value
                                                                  : ""}
                                                              </small>
                                                              {value.productId
                                                                .selectedVariant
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
                                                          {
                                                            value.productId
                                                              .productCatalogue.name
                                                          }
                                                        </p>
                                                        <p className="text-gray">
                                                          <span className="text-gray d-block text-uppercase">
                                                            {" "}
                                                            <small>
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[0]
                                                                ? value.productId
                                                                  .selectedVariant
                                                                  .variant[0]
                                                                  .parentVariant
                                                                  .variantName
                                                                : ""}
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[0]
                                                                ? "-"
                                                                : ""}
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[0]
                                                                ? value.productId
                                                                  .selectedVariant
                                                                  .variant[0]
                                                                  .value
                                                                : ""}
                                                            </small>
                                                            <br></br>
                                                            <small>
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[1]
                                                                ? " " +
                                                                value.productId
                                                                  .selectedVariant
                                                                  .variant[1]
                                                                  .parentVariant
                                                                  .variantName
                                                                : ""}
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[1]
                                                                ? "-"
                                                                : ""}
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[1]
                                                                ? value.productId
                                                                  .selectedVariant
                                                                  .variant[1]
                                                                  .value
                                                                : ""}
                                                            </small>
                                                            {value.productId
                                                              .selectedVariant
                                                              .variant[1] ? (
                                                              <br></br>
                                                            ) : null}
                                                            <small>
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[2]
                                                                ? " " +
                                                                value.productId
                                                                  .selectedVariant
                                                                  .variant[2]
                                                                  .parentVariant
                                                                  .variantName
                                                                : ""}
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[2]
                                                                ? "-"
                                                                : ""}
                                                              {value.productId
                                                                .selectedVariant
                                                                .variant[2]
                                                                ? value.productId
                                                                  .selectedVariant
                                                                  .variant[2]
                                                                  .value
                                                                : ""}
                                                            </small>
                                                            {value.productId
                                                              .selectedVariant
                                                              .variant[2] ? (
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

                                              <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                                                <p className="font-weight-medium text-light-success">
                                                  ₹<span>{value.price}</span>
                                                  <span className="text-gray ml-1">
                                                    x {value.quantity}
                                                  </span>
                                                </p>
                                              </div>
                                              <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                                                <div className="mb-4 pb-2">
                                                  {/* Ordered */}

                                                  {/* 
                                          {value.isCancelled===true ?
                                          <span className="isCancelled">Cancelled</span> 
                                          :
                                            (value.isDelivered===true ?
                                            <span className="isDelivered">Delivered</span>
                                            :
                                            (value.isShipped ===true ?
                                              <span className="isShipped">Shipped</span>
                                              :
                                              <span className="isProgress">In Progress</span>
                                              )
                                            )
                                          } */}

                                                  {value.isReturn === false ? (
                                                    <>
                                                      {value.isCancelled ===
                                                        true ? (
                                                        <span className="isCancelled">
                                                          Cancelled
                                                        </span>
                                                      ) : value.isDelivered ===
                                                        true ? (
                                                        <span className="isDelivered">
                                                          Delivered
                                                        </span>
                                                      ) : value.isShipped ===
                                                        true ? (
                                                        <span className="isShipped">
                                                          Shipped
                                                        </span>
                                                      ) : (
                                                        <span className="isProgress">
                                                          In Progress
                                                        </span>
                                                      )}
                                                    </>
                                                  ) : null}

                                                  <br />
                                                  <br />
                                                  {value.isDelivered === true ? (
                                                    <>
                                                      {value.isReturn === false &&
                                                        checkreturn() ? (
                                                        <button
                                                          className="return-button btn btn-primary"
                                                          onClick={
                                                            handleChangeRetuen
                                                          }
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
                                                        </>
                                                      )}
                                                    </>
                                                  ) : null}
                                                </div>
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
                          </div>
                        </div>
                      </div>
                    </div>
                ) : null}
                  </div>
            </div>
            </div>
          </div>
        </div>
        <div className="reset-password d-none" id="reset-password">
          <div className="modal-body custom-modal-body p-0">
            <div className="d-flex">
              <div className>
                <button
                  className="border-0 bg-none h5 text-warning reset-password-dismiss"
                  data-target="#user-details"
                  data-target-dismis="#reset-password"
                >
                  <i className="fas fa-chevron-left" />
                </button>
              </div>
            </div>
            <div className="modal-body custom-modal-body d-inline-block col-lg-5 col-md-6 pt-0">
              <div className="col-12 pb-3 pt-2">
                <h6>Reset Password</h6>
              </div>
              <form onSubmit={handleSubmit} className>
                <div className="form-group col-12 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-lock" />
                      </div>
                    </div>
                    <input
                      onChange={handleChange("OldPassword")}
                      required={true}
                      type="password"
                      className="form-control"
                      placeholder="Old Password"
                    />
                  </div>
                </div>
                <div className="form-group col-12 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-lock" />
                      </div>
                    </div>
                    <input
                      onChange={handleChange("newPassword")}
                      required={true}
                      type="password"
                      className="form-control"
                      placeholder="New Password"
                    />
                  </div>
                </div>
                <div className="form-group col-12 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-lock" />
                      </div>
                    </div>
                    <input
                      onChange={handleChange("confirmPassword")}
                      required={true}
                      type="password"
                      className="form-control"
                      placeholder="Confirm Password"
                    />
                  </div>
                </div>
                <div className="col-sm-10 mx-auto pt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block mb-4 px-4"
                  >
                    Reset Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      );
};

      export default Account;

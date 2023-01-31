import React, { useEffect, useState } from "react";
// import shopList from '../wrapper/shop/ShopList';
import Layout from "../layout/LayoutTwo";
import "../style/css/custom.css";
import "../style/css/modal.scss";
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
import { deletewishlist } from "../actions/wishlist";
import { Redirect } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { loadaddress, ActiveAccount } from "../actions/address";
import { fetchcart, buynowcart } from "../actions/cart";
import axios from "../Api/axios-auth";
import { useToasts } from "react-toast-notifications";
import { Modal } from "react-bootstrap";
import { Link } from "react-router-dom";

import DeliveryAddressModal from "../components/others/DeliveryAddressModal";
const BuyNow = () => {
  const dispatch = useDispatch();
  const [open, setopen] = useState(false);
  const [open1, setopen1] = useState(false);
  const { addToast } = useToasts();
  const [discount, setDiscount] = useState("");

  const [message, setmessage] = useState("");
  const [paymentmode, setpaymentmode] = useState("paytm");
  const [orderId, setOrderId] = useState("");
  const [modalShow, setModalShow] = useState("");
  const [checked1, setChecked1] = React.useState(true);
  const [redirect, setRedirect] = useState(false);
  const handleChange = (name) => (event) => {
    setDiscount(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    let catarray = [];
    let productarray = [];
    for (let i = 0; i < BUYNOWDETAILS?.length; i++) {
      catarray.push(BUYNOWDETAILS[i].productCatalogue.category.cat._id);
      productarray.push(BUYNOWDETAILS[i].productCatalogue._id);
    }
    let obj = {
      voucherTitle: discount,
      amount: BUYNOWITEMS.total.toFixed(2),
      category: catarray,
      product: productarray,
    };

    axios
      .post("/vouchers/validate-voucher", obj)
      .then((response) => {
        let res = JSON.parse(response.data);

        if (res.message === undefined) {
          if (res.voucherType === "percentage") {
            setmessage("Coupon Applied with " + res.discount + "% discount");
            dispatch(buynowcart(false, discount));
          } else {
            setmessage("Coupon Applied with Rs" + res.discount + "discount");
            dispatch(buynowcart(false, discount));
          }
          addToast("Coupon Successfully Applied", {
            appearance: "success",
            autoDismiss: true,
          });
        } else {
          dispatch(buynowcart(false, null));
          setDiscount("");

          setmessage("");
          addToast("Invalid coupon", {
            appearance: "error",
            autoDismiss: true,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .then(() => {
        console.log("-----always executes");
      });
  };
  const {
    LOADADDRESS,
    BUYNOWITEMS,
    BUYNOWDETAILS,
    SLUGBUYNOW,
    CARTITEMS,
    QUANTITYBUYNOW,
  } = useSelector((state) => state);
  console.log("jejeje", BUYNOWDETAILS[0].cod);
  const [address, setAddress] = useState({
    addressId: "",
    firstName: "",
    mobile: "",
    lastName: "",
    area: "",
    landmark: "",
    city: " ",
    state: "",
    stateCode: "",
    stateName: "",
    stateWithCode: "",
    pincode: "",
    country: "",
    type: "",
    orderAddressType: "shipping",
  });
  const [address1, setAddress1] = useState({
    addressId: "",

    firstName: "",
    lastName: "",
    mobile: "",
    area: "",
    landmark: "",
    city: " ",
    state: "",
    stateCode: "",
    stateName: "",
    stateWithCode: "",
    pincode: "",
    country: "",
    type: "",
    orderAddressType: "billing",
  });
  const handleToggle1 = (p) => {
    setAddress1({
      addressId: p.addressId,

      firstName: p.firstName,
      lastName: p.lastName,
      mobile: p.mobile,
      landmark: p.landmark,
      type: p.type,
      country: p.country,
      pincode: p.pincode,
      state: p.state,
      stateCode: p.stateCode,
      stateName: p.stateName,
      stateWithCode: p.stateWithCode,
      city: p.city,
      area: p.area,
      orderAddressType: "billing",
    });
  };
  const handleToggle = (p) => {
    setAddress({
      addressId: p.addressId,
      firstName: p.firstName,
      lastName: p.lastName,
      mobile: p.mobile,
      landmark: p.landmark,
      type: p.type,
      country: p.country,
      pincode: p.pincode,
      state: p.state,
      stateCode: p.stateCode,
      stateName: p.stateName,
      stateWithCode: p.stateWithCode,
      city: p.city,
      area: p.area,
      orderAddressType: "shipping",
    });
  };

  useEffect(() => {
    dispatch(loadaddress());
  }, [dispatch]);
  const makePayment = () => {
    getData({ amount: BUYNOWITEMS.total.toFixed(2) });
  };
  function post(details) {
    const form = buildForm(details);
    console.log("jdjd", form.form);

    document.body.appendChild(form);
    form.submit();
    form.remove();
  }
  function buildForm({ action, params }) {
    const form = document.createElement("form");
    form.setAttribute("method", "post");
    form.setAttribute("action", action);

    Object.keys(params).forEach((key) => {
      const input = document.createElement("input");
      input.setAttribute("type", "hidden");
      input.setAttribute("name", key);
      input.setAttribute("value", stringifyValue(params[key]));
      form.appendChild(input);
    });

    return form;
  }

  function isDate(val) {
    // Cross realm comptatible
    return Object.prototype.toString.call(val) === "[object Date]";
  }

  function isObj(val) {
    return typeof val === "object";
  }

  function stringifyValue(val) {
    if (isObj(val) && !isDate(val)) {
      return JSON.stringify(val);
    } else {
      return val;
    }
  }
  const getData = (data) => {
    axios
      .post("/transaction/create-transaction", data)
      .then((response) => {
        let res = JSON.parse(response.data);

        if (res.success === true) {
          // let paytmParams = {
          //   ...params,
          //   CHECKSUMHASH: checksum,
          // };
          let paytm = res.data;
          paytm.MID = "Ganpat08842142959326";
          var information = {
            action: "https://securegw.paytm.in/order/process",
            params: paytm,
          };

          post(information);
        } else {
          // seterror(res.message)
          addToast(res.message, { appearance: "error", autoDismiss: true });
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .then(() => {
        console.log("-----always executes");
      });
  };
  const orderNow = (event) => {
    event.preventDefault();
    if (address.firstName.length === 0) {
      addToast("Please Select/Add Address Before Placing Order", {
        appearance: "error",
        autoDismiss: true,
      });
      return 0;
    }
    if (address1.firstName.length === 0) {
      addToast("Please Select/Add Billing Address Before Placing Order", {
        appearance: "error",
        autoDismiss: true,
      });
      return 0;
    }
    let obj = {
      productId: SLUGBUYNOW,
      address: [address, address1],
      walletCash: false,
      voucherCode: discount,
      quantity: QUANTITYBUYNOW,
      paymentType: "cod",
    };

    // console.log("===>>>",obj)

    if (paymentmode === "paytm") {
      makePayment();
      obj.type = "buynow";
      obj.paymentType = "online";

      localStorage.setItem("orderKaro", JSON.stringify(obj));
      return 0;
    }
    localStorage.removeItem("orderKaro");

    axios
      .post("/order/buy-now", obj)
      .then((response) => {
        let res = JSON.parse(response.data);

        if (res.success === true) {
          // alert("OTP Sent Successfully")
          setOrderId(res.data.orderId);
          setModalShow(true);
          dispatch(fetchcart());

          // addToast("OTP Sent", { appearance: "success", autoDismiss: true });
        } else {
          // seterror(res.message)
          addToast(res.message, { appearance: "error", autoDismiss: true });
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .then(() => {
        console.log("-----always executes");
      });
  };
  useEffect(() => {
    if (LOADADDRESS.length !== 0) {
      setAddress({
        addressId: LOADADDRESS[LOADADDRESS.length - 1].addressId,
        firstName: LOADADDRESS[LOADADDRESS.length - 1].firstName,
        lastName: LOADADDRESS[LOADADDRESS.length - 1].lastName,
        mobile: LOADADDRESS[LOADADDRESS.length - 1].mobile,
        landmark: LOADADDRESS[LOADADDRESS.length - 1].landmark,
        type: LOADADDRESS[LOADADDRESS.length - 1].type,
        country: LOADADDRESS[LOADADDRESS.length - 1].country,
        pincode: LOADADDRESS[LOADADDRESS.length - 1].pincode,
        state: LOADADDRESS[LOADADDRESS.length - 1].state,
        stateCode: LOADADDRESS[LOADADDRESS.length - 1].stateCode,
        stateName: LOADADDRESS[LOADADDRESS.length - 1].stateName,
        stateWithCode: LOADADDRESS[LOADADDRESS.length - 1].stateWithCode,
        city: LOADADDRESS[LOADADDRESS.length - 1].city,
        area: LOADADDRESS[LOADADDRESS.length - 1].area,
        orderAddressType: "shipping",
      });
      setAddress1({
        addressId: LOADADDRESS[LOADADDRESS.length - 1].addressId,

        firstName: LOADADDRESS[LOADADDRESS.length - 1].firstName,
        lastName: LOADADDRESS[LOADADDRESS.length - 1].lastName,
        mobile: LOADADDRESS[LOADADDRESS.length - 1].mobile,
        landmark: LOADADDRESS[LOADADDRESS.length - 1].landmark,
        type: LOADADDRESS[LOADADDRESS.length - 1].type,
        country: LOADADDRESS[LOADADDRESS.length - 1].country,
        pincode: LOADADDRESS[LOADADDRESS.length - 1].pincode,
        state: LOADADDRESS[LOADADDRESS.length - 1].state,
        stateCode: LOADADDRESS[LOADADDRESS.length - 1].stateCode,
        stateName: LOADADDRESS[LOADADDRESS.length - 1].stateName,
        stateWithCode: LOADADDRESS[LOADADDRESS.length - 1].stateWithCode,
        city: LOADADDRESS[LOADADDRESS.length - 1].city,
        area: LOADADDRESS[LOADADDRESS.length - 1].area,
        orderAddressType: "billing",
      });
    }
  }, [dispatch, LOADADDRESS]);
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/arjoishopall?page=1`} />;
  }
  return (
    <Layout>
      {/* {modalShow===true?( <div className="modal-bg">
      <div className="modal-success">
        <span>{message}</span><br/>
        <button onClick={()=>setModalShow(false)} >OK</button>
      </div>
    </div>):null}  */}
      <Modal
        show={modalShow}
        centered
        onHide={() => {
          dispatch(ActiveAccount("myOrder"));

          setModalShow(false);
          window.location.href = "/my-account";
        }}
      >
        <Modal.Body className="p-0">
          <div className="modal-content custom-modal-content">
            <div className="modal-body custom-modal-body pt-0">
              <div className="text-center mt-4">
                <p className="text-success h6-max-xxs font-weight-bold">
                  Your Order has been Placed.
                </p>
                <p className="text-success h6-max-xxs font-weight-bold">
                  OrderId: {orderId}
                </p>
                <p className="text-success h6-max-xxs font-weight-bold">
                  Please Check Your Email For Invoice
                </p>
              </div>
            </div>
            <div className="col-sm-8 mx-auto mb-4">
              <Link to="/my-account">
                <button
                  onClick={() => {
                    dispatch(ActiveAccount("myOrder"));
                    setModalShow(false);
                  }}
                  className="btn btn-primary btn-block mb-4"
                >
                  Ok
                </button>
              </Link>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <div>
        <div className="py-3 bg-white">
          <div className="container px-sm-0">
            <div className="row">
              <div className="col-12">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb pl-0 h5 main-heading custom-breadcrumb">
                    <li className="breadcrumb-item">
                      <a href="/">Home</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      BuyNow
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <section className="py-0">
          <div className="container checkout px-sm-0">
            <div className="row">
              <div className="col-lg-9 py-3">
                <div className="card mb-3">
                  <div
                    onClick={() => setopen(!open)}
                    className="card-header bg-none d-flex justify-content-between w-100"
                  >
                    <div>
                      <span className="font-weight-medium">
                        Delivery Address{" "}
                      </span>
                      <span className="text-success">
                        <i className="fas fa-check-circle ml-1" />
                      </span>
                      <div className="edit-right-top">
                        <button className="btn bg-none pb-1 pl-2 p-0 text-warning">
                          {/* <i className="fas fa-arrow-down" /> */}
                          <div>
                            {open ? (
                              <img
                                onClick={() => setopen(!open)}
                                style={{ marginLeft: "auto" }}
                                src="/assets/images/icons/arrdown.png"
                                alt=""
                                className="img-style"
                              />
                            ) : (
                              <img
                                onClick={() => setopen(!open)}
                                style={{ marginLeft: "auto" }}
                                src="/assets/images/icons/arrup.png"
                                alt=""
                                className="img-style arrup"
                              />
                            )}
                          </div>
                        </button>
                      </div>

                      <div
                        style={{
                          display: LOADADDRESS.length > 0 ? "" : "none",
                        }}
                        className="row mx-0"
                      >
                        <div className=" col-12 mb-2">
                          <div className="">
                            <div className="card-body d-sm-flex">
                              <div>
                                <i className="fas fa-home" />
                              </div>
                              <div className="col-sm px-sm-3 px-0">
                                <span className="font-weight-medium">
                                  ({address.type})
                                </span>
                                <span className="name d-block">
                                  {address.firstName} {address.lastName}
                                </span>
                                <span className="address">
                                  {address.area}, {address.state},{" "}
                                  {address.city}
                                  <br></br>Landmark:{address.landmark}
                                  <br></br>Pincode: {address.pincode},India
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div></div>
                  </div>
                  <div className="px-3 pt-3">
                    <button
                      className="btn btn-block bg-none px-0 pb-3 pt-0 d-flex"
                      data-target="#add-delivery-address-modal"
                      data-toggle="modal"
                      data-dismiss="modal"
                      aria-expanded="false"
                      aria-controls="add-delivery-address-modal-title"
                    >
                      <span className="add-icon-btn d-flex align-items-center justify-content-center rounded-circle border border-warning">
                        <i className="ti-plus" />
                      </span>
                      <span className="ml-3 text-warning">
                        Add New Address 1
                      </span>
                    </button>
                  </div>

                  <div
                    style={{ display: open === false ? "none" : "" }}
                    className="card-body"
                  >
                    <div className>
                      {LOADADDRESS && LOADADDRESS.length > 0 ? (
                        <button
                          className="btn btn-block bg-none px-0 pb-3 pt-0 d-none"
                          data-target="#add-delivery-address-modal"
                          data-toggle="modal"
                          data-dismiss="modal"
                          aria-expanded="false"
                          aria-controls="add-delivery-address-modal-title"
                        >
                          <span className="add-icon-btn d-flex align-items-center justify-content-center rounded-circle border border-warning">
                            <i className="ti-plus" />
                          </span>
                          <span className="ml-3 text-warning">
                            Add New Address
                          </span>
                        </button>
                      ) : null}
                      {LOADADDRESS && LOADADDRESS.length > 0 ? (
                        LOADADDRESS.map((value, index) => {
                          return (
                            <div className="row ml-0">
                              <div className="custom-radio address-radio mb-3 w-100">
                                <div className="row mx-0">
                                  <div className=" col-12 mb-2">
                                    <div className="card">
                                      <div className="card-body d-sm-flex">
                                        <input
                                          onChange={() => handleToggle(value)}
                                          // value={value}
                                          style={{
                                            marginTop: "0.3em",
                                            marginRight: "0.8em",
                                          }}
                                          className="custom-radio-input"
                                          id={`redioid${index}`}
                                          checked={
                                            value.addressId ===
                                            address.addressId
                                              ? "checked"
                                              : ""
                                          }
                                          type="radio"
                                          name="delivery-address"
                                        />
                                        <label
                                          for={`redioid${index}`}
                                          className="font-weight-normal"
                                        >
                                          <div>
                                            <i className="fas fa-home" />
                                          </div>
                                          <div className="col-sm px-sm-3 px-0">
                                            <span className="font-weight-medium">
                                              ({value.type})
                                            </span>
                                            <span className="name d-block">
                                              {value.firstName} {value.lastName}
                                            </span>
                                            <span className="address">
                                              {value.area}, {value.state},{" "}
                                              {value.city}
                                              <br></br>Landmark:{value.landmark}
                                              <br></br>Pincode: {value.pincode}
                                              ,India
                                            </span>
                                          </div>
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="h-100 ">
                          <div className="text-center h-100 d-flex justify-content-center align-items-center">
                            <div className="card-body">
                              <h5 className="mb-4">
                                You have not added your address
                              </h5>
                              <button
                                type="button"
                                className="btn btn-primary my-3"
                                data-target="#add-delivery-address-modal"
                                data-toggle="modal"
                                data-dismiss="modal"
                                aria-expanded="false"
                                aria-controls="add-delivery-address-modal-title"
                              >
                                Add new Address
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: "20px" }} className="row">
                  <div className="col">
                    <label style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        style={{
                          width: "18px",
                          height: "20px",
                          background: "#D94645",
                        }}
                        checked={checked1}
                        onChange={() => setChecked1(!checked1)}
                      />
                      <span
                        style={{
                          lineHeight: "3.2",
                          paddingLeft: "5px",
                          flex: "1",
                          marginTop: "-15px",
                          fontWeight: 600,
                        }}
                      >
                        Use Billing Address same as Delivery Address
                      </span>
                    </label>
                  </div>
                </div>
                <div
                  style={{ display: checked1 === true ? "none" : "" }}
                  className="card mb-3"
                >
                  <div
                    onClick={() => setopen1(!open1)}
                    className="card-header bg-none d-flex justify-content-between w-100"
                  >
                    <div>
                      <span className="font-weight-medium">
                        Billing Address{" "}
                      </span>
                      <span className="text-success">
                        <i className="fas fa-check-circle ml-1" />
                      </span>
                      <div className="edit-right-top">
                        <button className="btn bg-none pb-1 pl-2 p-0 text-warning">
                          {/* <i className="fas fa-arrow-down" /> */}
                          <div>
                            {open1 ? (
                              <img
                                onClick={() => setopen1(!open1)}
                                style={{ marginLeft: "auto" }}
                                src="/assets/images/icons/arrdown.png"
                                alt=""
                                className="img-style"
                              />
                            ) : (
                              <img
                                onClick={() => setopen1(!open1)}
                                style={{ marginLeft: "auto" }}
                                src="/assets/images/icons/arrdown.png"
                                alt=""
                                className="img-style arrup"
                              />
                            )}
                          </div>
                        </button>
                      </div>

                      <div
                        style={{
                          display: LOADADDRESS.length > 0 ? "" : "none",
                        }}
                        className="row mx-0"
                      >
                        <div className=" col-12 mb-2">
                          <div className="">
                            <div className="card-body d-sm-flex">
                              <div>
                                <i className="fas fa-home" />
                              </div>
                              <div className="col-sm px-sm-3 px-0">
                                <span className="font-weight-medium">
                                  ({address1.type})
                                </span>
                                <span className="name d-block">
                                  {address1.firstName} {address1.lastName}
                                </span>
                                <span className="address">
                                  {address1.area}, {address1.state},{" "}
                                  {address1.city}
                                  <br></br>Landmark:{address1.landmark}
                                  <br></br>Pincode: {address1.pincode},India
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div></div>
                  </div>

                  <div
                    style={{ display: open1 === false ? "none" : "" }}
                    className="card-body"
                  >
                    <div className>
                      {LOADADDRESS && LOADADDRESS.length > 0 ? (
                        <button
                          className="btn btn-block bg-none px-0 pb-3 pt-0 d-flex"
                          data-target="#add-delivery-address-modal"
                          data-toggle="modal"
                          data-dismiss="modal"
                          aria-expanded="false"
                          aria-controls="add-delivery-address-modal-title"
                        >
                          <span className="add-icon-btn d-flex align-items-center justify-content-center rounded-circle border border-warning">
                            <i className="ti-plus" />
                          </span>
                          <span className="ml-3 text-warning">
                            Add New Address
                          </span>
                        </button>
                      ) : null}
                      {LOADADDRESS && LOADADDRESS.length > 0 ? (
                        LOADADDRESS.map((value, index) => {
                          return (
                            <div className="row ml-0">
                              <div className="custom-radio address-radio mb-3">
                                {/* <input onChange={() => handleToggle1(value)} 
                                  defaultChecked={index === LOADADDRESS.length - 1}
                                  className="custom-radio-input" type="radio" name="delivery-address" id="delivery-address2" defaultValue="option1" hidden /> */}
                                {/* <label className="custom-radio-label" htmlFor="delivery-address2"> */}
                                <div className="row mx-0">
                                  <div className=" col-12 mb-2">
                                    <div className="card">
                                      <div className="card-body d-sm-flex">
                                        <input
                                          onChange={() => handleToggle1(value)}
                                          // value={value}
                                          style={{ marginTop: "2em" }}
                                          className="custom-radio-input"
                                          checked={
                                            value.addressId ===
                                            address1.addressId
                                              ? "checked"
                                              : ""
                                          }
                                          type="radio"
                                          name="delivery-address1"
                                        />
                                        <div>
                                          <i className="fas fa-home" />
                                        </div>
                                        <div className="col-sm px-sm-3 px-0">
                                          <span className="font-weight-medium">
                                            ({value.type})
                                          </span>
                                          <span className="name d-block">
                                            {value.firstName} {value.lastName}
                                          </span>
                                          <span className="address">
                                            {value.area}, {value.state},{" "}
                                            {value.city}
                                            <br></br>Landmark:{value.landmark}
                                            <br></br>Pincode: {value.pincode}
                                            ,India
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                {/* </label> */}
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="h-100 ">
                          <div className="text-center h-100 d-flex justify-content-center align-items-center">
                            <div className="card-body">
                              <h5 className="mb-4">
                                You have not added your address
                              </h5>
                              <button
                                type="button"
                                className="btn btn-primary my-3"
                                data-target="#add-delivery-address-modal"
                                data-toggle="modal"
                                data-dismiss="modal"
                                aria-expanded="false"
                                aria-controls="add-delivery-address-modal-title"
                              >
                                Add new Address
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="card mb-3">
                  <div className="card-header bg-none d-flex justify-content-between w-100">
                    <div>
                      <span className="font-weight-medium">Payment</span>
                    </div>
                  </div>
                  <div style={{ marginTop: "20px" }} className="row">
                    {/* <div className='col ml-4'>

                      <label style={{ display: "flex" }}>
                        <input type="checkbox" style={{ width: "18px", height: "20px", background: "#D94645" }}
                          checked={walletcash}
                          onChange={() => 
                            {
                              if(walletcash===false)
                              {
                                dispatch(buynowcart(true,discount))
                              }
                              else{
                                dispatch(buynowcart(false,discount))
                              }
                            setwalletcash(!walletcash)
                            }
                          }
                        />
                        <span style={{ lineHeight: '3.2', paddingLeft: '5px', flex: '1', marginTop: "-15px", fontWeight: 600 }}>Use Arjoi Points</span>
                      </label>
                    </div> */}
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6 col-12 px-0">
                        <div className="card py-2 mb-3 billing-detail bg-white">
                          <div className="card-body">
                            <div className="d-flex justify-content-between py-2">
                              <div>Sub Total</div>
                              <div>
                                <span>₹</span>
                                <span>
                                  {BUYNOWITEMS !== null
                                    ? BUYNOWITEMS.sub_total?.toFixed(2)
                                    : null}
                                </span>
                              </div>
                            </div>
                            <div className="d-flex justify-content-between py-2">
                              <div>Delivery Charges</div>
                              <div>
                                <span>₹</span>
                                <span>
                                  {BUYNOWITEMS.shippingCost?.toFixed(2)}
                                </span>
                              </div>
                            </div>
                            {/* <div className="d-flex justify-content-between py-2">
                              <div>Arjoi Points</div>
                              <div><span>-₹</span><span>{BUYNOWITEMS!==null?(BUYNOWITEMS.walletCash.toFixed(2)):null}</span></div>
                            </div> */}
                            <div className="d-flex justify-content-between py-2">
                              <div>Coupon Discount</div>
                              <div>
                                <span>-₹</span>
                                <span>
                                  {BUYNOWITEMS !== null
                                    ? BUYNOWITEMS.voucherCash?.toFixed(2)
                                    : null}
                                </span>
                              </div>
                            </div>
                            {/* <div className="d-flex justify-content-between py-2">
                              <div>Tax</div>
                              <div><span>₹</span><span>{BUYNOWITEMS!==null?(BUYNOWITEMS.tax.toFixed(2)):null}</span></div>
                            </div> */}
                          </div>
                          <div className="card-footer bg-none">
                            <div className="d-flex justify-content-between">
                              <div>Amount Payable</div>
                              <div>
                                <span>₹</span>
                                <span>
                                  {BUYNOWITEMS !== null
                                    ? BUYNOWITEMS.total?.toFixed(2)
                                    : null}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className="col-md-6 col-12 "
                        style={{ display: "flex" }}
                      >
                        <div>
                          <p className="text-dark h6 mt-2">Coupon</p>
                          <div className="input-group input-group-lg  inputs">
                            <form onSubmit={handleSubmit}>
                              <div className="row">
                                <div className="col-md-8 py-2">
                                  <input
                                    onChange={handleChange("discount")}
                                    type="text"
                                    className="form-control bg-none"
                                    placeholder="Type Coupon Code"
                                    aria-describedby="basic-addon1"
                                  />
                                </div>
                                <div className="col">
                                  <div className="input-group-append py-2">
                                    <button
                                      type="submit"
                                      className="input-group-text font-weight-medium bg-none text-warning save-details"
                                    >
                                      Apply
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </form>
                            <p>{message}</p>
                          </div>
                        </div>
                      </div>
                      {/* <div
                        className='col-md-6 col-12 '
                        style={{ display: 'flex' }}
                      >
                        <div >
                          <p className="text-dark h6 mt-2">Coupon</p>
                          <div className="input-group input-group-lg border rounded inputs mt-3 mb-1 ">
                            <input type="text" className="form-control bg-none" placeholder="Type Coupon Code" aria-describedby="basic-addon1" />
                            <div className="input-group-append">
                              <button type className="input-group-text font-weight-medium bg-none text-warning save-details">Apply</button>
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    <form action>
                      <div className="row mx-0 mb-3">
                        <div
                          onClick={() => setpaymentmode("paytm")}
                          className="custom-radio col-auto mt-2"
                        >
                          <input
                            className="custom-radio-input"
                            type="radio"
                            name="paymentmode"
                            id="paymentmode2"
                            defaultValue="option2"
                            defaultChecked
                            hidden
                          />
                          <label
                            className="custom-radio-label"
                            htmlFor="paymentmode2"
                          >
                            Online Payment
                          </label>
                        </div>
                        {BUYNOWDETAILS[0].cod === true ? (
                          <div
                            onClick={() => setpaymentmode("cod")}
                            className="custom-radio col-auto mt-2"
                          >
                            <input
                              className="custom-radio-input"
                              type="radio"
                              name="paymentmode"
                              id="paymentmode1"
                              defaultValue="option1"
                              hidden
                            />
                            <label
                              className="custom-radio-label"
                              htmlFor="paymentmode1"
                            >
                              Cash on Delivery
                            </label>
                          </div>
                        ) : null}
                      </div>
                      <button
                        onClick={orderNow}
                        className="btn btn-primary px-sm-5 mb-3"
                      >
                        Make Payment
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 py-3 d-none d-lg-block my-cart-box">
                <div className="card">
                  <div className="card-header bg-none font-weight-medium">
                    My Cart
                  </div>
                  {BUYNOWDETAILS && BUYNOWDETAILS.length === 0 ? (
                    <div className="d-flex align-items-center justify-content-center ">
                      <div className="text-center mt-2">
                        <div className="empty-cart-img">
                          <img
                            src="/assets/images/icons/empty-cart.png"
                            alt=""
                            className="img-cat"
                          />{" "}
                        </div>
                        <div className="card-body">
                          <p className="text-gray">Empty Cart!</p>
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
                            href="/"
                            className="btn btn-primary mt-3"
                          >
                            Start Shopping
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  <div className="card-body p-0">
                    {BUYNOWDETAILS && BUYNOWDETAILS.length > 0
                      ? BUYNOWDETAILS.map((value, index) => {
                          return (
                            <div className="product-card py-3">
                              <div className="d-flex justify-content-end align-items-center col-12">
                                {/* <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" /> */}
                                {/* <div className="product-small">Standard: 2hrs</div> */}
                              </div>
                              <div className="d-xl-flex">
                                <div className="producr-image-holder col-xl-5  pt-0 pb-3 px-2">
                                  {value.productCatalogue !== null &&
                                  (value.productCatalogue.imageUrls[0] ||
                                    value.selectedVariant.imageUrls[0]) ? (
                                    <img
                                      src={
                                        value.selectedVariant &&
                                        value.selectedVariant.imageUrls.length >
                                          0
                                          ? value.selectedVariant.imageUrls[0]
                                              .url
                                          : value.productCatalogue.imageUrls[0]
                                              .url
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
                                  {/* <img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /> */}
                                </div>
                                <div className="product-card-content px-2 d-flex align-items-center text-capitalize">
                                  <div>
                                    <div className="mb-2">
                                      <div className="text-truncate2">
                                        {value.productCatalogue.name}
                                      </div>
                                      <span className="text-gray d-block text-uppercase">
                                        <small>
                                          {" "}
                                          {value.selectedVariant.variant[0]
                                            ? value.selectedVariant.variant[0]
                                                .parentVariant.variantName
                                            : ""}
                                          {value.selectedVariant.variant[0]
                                            ? "-"
                                            : ""}
                                          {value.selectedVariant.variant[0]
                                            ? value.selectedVariant.variant[0]
                                                .value
                                            : ""}
                                        </small>
                                        <br></br>
                                        <small>
                                          {value.selectedVariant.variant[1]
                                            ? " " +
                                              value.selectedVariant.variant[1]
                                                .parentVariant.variantName
                                            : ""}
                                          {value.selectedVariant.variant[1]
                                            ? "-"
                                            : ""}
                                          {value.selectedVariant.variant[1]
                                            ? value.selectedVariant.variant[1]
                                                .value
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
                                          {value.selectedVariant.variant[2]
                                            ? "-"
                                            : ""}
                                          {value.selectedVariant.variant[2]
                                            ? value.selectedVariant.variant[2]
                                                .value
                                            : ""}
                                        </small>
                                        {value.selectedVariant.variant[2] ? (
                                          <br></br>
                                        ) : null}
                                      </span>
                                    </div>
                                    {/* <div className="text-gray small text-uppercase">1 KG</div> */}
                                    <div className="product-price">
                                      <span>₹</span>
                                      <span>
                                        {value.price}X{QUANTITYBUYNOW}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      : null}
                  </div>
                  <div className="card-footer px-0 bg-none">
                    <button
                      onClick={() => {
                        let productId = [];
                        for (var i = 0; i < BUYNOWDETAILS.length; i++) {
                          productId.push(BUYNOWDETAILS[i].productId);
                        }
                        dispatch(deletewishlist(productId, addToast));
                      }}
                      className="btn text-warning btn-block"
                    >
                      <i className="fas fa-heart mr-2" />
                      <span>Move to Wishlist</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <DeliveryAddressModal />
      </div>
    </Layout>
  );
};

export default BuyNow;

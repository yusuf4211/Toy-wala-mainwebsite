import React, { useState, useRef } from "react";
// import Layout from '../layout/LayoutTwo';
import "../../style/css/custom.css";
import { useSelector, useDispatch } from "react-redux";
import axios from "../../Api/axios-auth";
import { useToasts } from "react-toast-notifications";
import { NavLink } from "react-router-dom";
import {
  loginState,
  loginSuccess,
  authenticated,
  verifyState,
} from "../../actions/login";
import { BASE_URL } from "../../Api/constants";
import { loadprofile } from "../../actions/address";

const ChangeMobileNumber = () => {
  const { addToast } = useToasts();
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");
  const [modalShow, setModalShow] = useState("");
  const [modalShow1, setModalShow1] = useState("");
  const [modalShow2, setModalShow2] = useState("");
  const [modalShow4, setModalShow4] = useState("");

  const [code, setcode] = useState({
    code1: "",
    code2: "",
    code3: "",
    code4: "",
    code5: "",
    code6: "",
  });
  const { code1, code2, code3, code4, code5, code6 } = code;
  const myRefname = useRef(null);
  const myRefname1 = useRef(null);
  const myRefname3 = useRef(null);
  const handleClick3 = () => {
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
  const handleClick1 = () => {
    // myRefname.current.focus();
    myRefname1.current.dispatchEvent(
      new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      })
    );
  };
  const [error, seterror] = useState("");
  const { Mobile, loginstate, verifystate } = useSelector((state) => state);
  const handleChange1 = (name) => (event) => {
    setcode({ ...code, error: false, [name]: event.target.value });
  };
  const resendotp = () => {
    setcode({
      code1: "",
      code2: "",
      code3: "",
      code4: "",
      code5: "",
      code6: "",
    });
    let obj = {
      countryCode: "+91",
      mobileNumber: Mobile,
    };
    let url;
    if (verifystate === true) {
      url = "/profile/update-mobile";
    } else {
      url = "/login/loginOTP";
    }
    axios
      .post(url, obj)
      .then((response) => {
        let res = JSON.parse(response.data);

        if (res.success === true) {
          setMessage("OTP Sent Successfully");
          if (verifystate === true) setModalShow2(true);
          else setModalShow(true);
          // alert("OTP Sent Successfully")
          // addToast("OTP Sent", { appearance: "success", autoDismiss: true });
        } else {
          seterror(res.message);
          // addToast(response.data.message, { appearance: "error", autoDismiss: true });
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .then(() => {
        console.log("-----always executes");
      });
  };
  const sendactivationlink = (session) => {
    fetch(BASE_URL + "/send-activation-link", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + session,
      },
      body: JSON.stringify({}),
    })
      .then((response) => response.json())
      // .then((res) => {
      //   if (res.message === "Link sent") {
      //     setMessage(
      //       "Email Activation Link Has Been Sent.Please Click On the Link Recieved On Your Email To Verify It"
      //     );
      //     setModalShow1(false);
      //   } else {
      //   }
      // })
      .catch((err) => console.log(err));
  };

  const handleSubmit1 = (event) => {
    event.preventDefault();
    if (
      (
        code.code1 +
        code.code2 +
        code.code3 +
        code.code4 +
        code.code5 +
        code.code6
      ).length < 6
    ) {
      addToast("Password too short", {
        appearance: "error",
        autoDismiss: true,
      });
    } else {
      let obj = {
        code:
          code.code1 +
          code.code2 +
          code.code3 +
          code.code4 +
          code.code5 +
          code.code6,
      };
      axios
        .post("/profile/verify-code", obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            setMessage("Otp Verified successfully");
            dispatch(loadprofile());
            setModalShow4(true);
            handleClick3();
            // addToast("Otp Verified successfully", { appearance: "success", autoDismiss: true });
          } else {
            seterror(res.message);

            // handleClick3()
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

  const onlyNumberAllow1 = (e) => {
    const re = /[0-9]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      (
        code.code1 +
        code.code2 +
        code.code3 +
        code.code4 +
        code.code5 +
        code.code6
      ).length < 6
    ) {
      addToast("Password too short", {
        appearance: "error",
        autoDismiss: true,
      });
    } else {
      let obj = {
        countryCode: "+91",
        mobileNumber: Mobile,
        code:
          code.code1 +
          code.code2 +
          code.code3 +
          code.code4 +
          code.code5 +
          code.code6,
      };
      axios
        .post("/login/verifyOTP", obj)
        .then((response) => {
          let res = JSON.parse(response.data);

          if (res.success === true) {
            addToast("Otp Verified successfully", {
              appearance: "success",
              autoDismiss: true,
            });
            setModalShow1(false);
            setModalShow4(false);

            if (loginstate === false) {
              setModalShow4(false);
              // setMessage(
              //   "Email Activation Link Has Been Sent.Please Click On the Link Recieved On Your Email To Verify It"
              // );
              window.reload();
              // setModalShow1(false);
              // dispatch(loginState(false));
              // handleClick()
            } else {
              if (
                res.data.profile.mobileVerified === true &&
                res.data.profile.emailVerified === false
              ) {
                sendactivationlink(res.sessionId);
                return 0;
              }
              if (res.data.profile.active === false) {
                setMessage("You have been banned from using this website");
                setModalShow1(true);
                return 0;
              }

              localStorage.setItem("accesstoken", res.sessionId);
              localStorage.setItem(
                "userData",
                JSON.stringify(res.data.profile)
              );
              handleClick1();
              dispatch(loginSuccess(true));
              dispatch(authenticated(true));
              addToast("Login Successful", {
                appearance: "success",
                autoDismiss: true,
              });
              setModalShow1(false);
              window.reload();
            }
          } else {
            seterror(res.message);

            // addToast(res.message, { appearance: "error", autoDismiss: true });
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

  return (
    <div
      className="modal fade custom-modal"
      data-keyboard="false"
      data-backdrop="static"
      id="change-mobile-number-modal"
      tabIndex={-1}
      role="dialog"
      aria-labelledby="change-mobile-number-modal-title"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content custom-modal-content">
          {modalShow === true ? (
            <div className="modal-bg">
              <div style={{ marginTop: "-8em" }} className="modal-success">
                <span>{message}</span>
                <br />
                <button onClick={() => setModalShow(false)}>OK</button>
              </div>
            </div>
          ) : null}

          {modalShow2 === true ? (
            <div style={{ height: "74vh" }} className="modal-bg">
              <div style={{ marginTop: "-8em" }} className="modal-success">
                <span>{message}</span>
                <br />
                <button onClick={() => setModalShow2(false)}>OK</button>
              </div>
            </div>
          ) : null}
          {modalShow4 === true ? (
            <div style={{ height: "74vh" }} className="modal-bg">
              <div style={{ marginTop: "-8em" }} className="modal-success">
                <span>{message}</span>
                <br />
                <button
                  onClick={() => {
                    setModalShow4(false);
                    dispatch(verifyState(false));
                    setcode({
                      code1: "",
                      code2: "",
                      code3: "",
                      code4: "",
                      code5: "",
                      code6: "",
                    });
                    seterror("");
                    handleClick3();
                  }}
                >
                  OK
                </button>
              </div>
            </div>
          ) : null}

          {modalShow1 === true ? (
            <div className="modal-bg">
              <div
                style={{ marginTop: "-8em", width: "89%" }}
                className="modal-success"
              >
                <span>{message}</span>
                <br />
                <button
                  onClick={() => {
                    setModalShow1(false);
                    handleClick();
                  }}
                >
                  OK
                </button>
              </div>
            </div>
          ) : null}
          <div className="modal-body custom-modal-body p-4">
            <div style={{ display: "none" }}>
              <NavLink to="/home" className="nav-link">
                {" "}
                <button
                  ref={myRefname1}
                  type="button"
                  className="close"
                  data-dismiss="modal"
                  aria-label="Close"
                >
                  <span className="text-warning ti-close" />
                </button>
              </NavLink>
            </div>

            <div style={{ display: "none" }}>
              <button
                ref={myRefname3}
                type="button"
                className="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                <span className="text-warning ti-close" />
              </button>
            </div>

            <div className="d-flex align-items-center  mb-4 pt-2">
              {loginstate === true ? (
                <div className>
                  <button
                    onClick={() => {
                      setcode({
                        code1: "",
                        code2: "",
                        code3: "",
                        code4: "",
                        code5: "",
                        code6: "",
                      });
                      seterror("");
                    }}
                    className="border-0 bg-none h5 text-warning"
                    data-target="#login-signup-modal"
                    data-toggle="modal"
                    aria-expanded="false"
                    aria-controls="login-signup-modal-title"
                    data-dismiss="modal"
                    aria-label="Close"
                  >
                    <i className="fas fa-chevron-left" />
                  </button>
                </div>
              ) : null}

              {verifystate === true ? (
                <div className>
                  <button
                    onClick={() => {
                      setcode({
                        code1: "",
                        code2: "",
                        code3: "",
                        code4: "",
                        code5: "",
                        code6: "",
                      });
                      seterror("");
                    }}
                    className="border-0 bg-none h5 text-warning"
                    data-target="#add-mobile-number-modal"
                    data-toggle="modal"
                    aria-expanded="false"
                    aria-controls="add-mobile-number-modal-title"
                    data-dismiss="modal"
                    aria-label="Close"
                  >
                    {/* <i className="fas fa-chevron-left" /> */}
                  </button>
                </div>
              ) : null}

              <div style={{ display: "none" }} className>
                <NavLink to="/" className="nav-link">
                  {" "}
                  <button
                    style={{ display: "none" }}
                    ref={myRefname}
                    type="button"
                    className="close"
                    data-dismiss="modal"
                    aria-label="Close"
                  >
                    {/* <span className="text-warning ti-close" /> */}
                  </button>
                </NavLink>
                <button
                  className="border-0 bg-none h5 text-warning"
                  data-target="#login-signup-modal"
                  data-toggle="modal"
                  aria-expanded="false"
                  aria-controls="login-signup-modal-title"
                  data-dismiss="modal"
                  aria-label="Close"
                >
                  <span className="text-warning ti-close" />
                </button>
              </div>
              <button
                class="border-0 bg-none h5 text-warning"
                data-target="#login-signup-modal"
                data-toggle="modal"
                aria-expanded="false"
                aria-controls="login-signup-modal-title"
                data-dismiss="modal"
                aria-label="Close"
              >
                {/* <i class="fas fa-chevron-left">
                  </i> */}
              </button>
              <div className="text-center col">
                <p className="font-weigt-normal">Verify OTP</p>
              </div>
            </div>
            <form
              onSubmit={verifystate === true ? handleSubmit1 : handleSubmit}
              method="get"
              className="digit-group"
              data-group-name="digits"
              data-autosubmit="false"
              autoComplete="off"
            >
              <div className="mb-3 text-center">
                <img src="assets/images/icons/mobile-message.png" alt="" />
              </div>
              <div className="text-center mx-auto text-gray">
                Enter the 6-digit OTP sent to <br />
                your Mobile number{" "}
                <span className="text-dark">+91 {Mobile}</span>
              </div>
              <div className="form-group col-11 pt-3 mx-auto">
                <div className="d-flex justify-content-center mb-4">
                  <input
                    value={code1}
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    onChange={handleChange1("code1")}
                    class="form-control"
                    required={true}
                    maxLength="1"
                    type="text"
                    id="digit-1"
                    name=""
                    data-next="digit-2"
                  />
                  <input
                    value={code2}
                    onChange={handleChange1("code2")}
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    class="form-control"
                    required={true}
                    maxLength="1"
                    type="text"
                    id="digit-2"
                    name=""
                    data-next="digit-3"
                    data-previous="digit-1"
                  />
                  <input
                    value={code3}
                    onChange={handleChange1("code3")}
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    class="form-control"
                    required={true}
                    maxLength="1"
                    type="text"
                    id="digit-3"
                    name=""
                    data-next="digit-4"
                    data-previous="digit-2"
                  />
                  <input
                    value={code4}
                    onChange={handleChange1("code4")}
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    class="form-control"
                    required={true}
                    maxLength="1"
                    type="text"
                    id="digit-4"
                    name=""
                    data-next="digit-5"
                    data-previous="digit-3"
                  />
                  <input
                    value={code5}
                    onChange={handleChange1("code5")}
                    class="form-control"
                    required={true}
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    maxLength="1"
                    type="text"
                    id="digit-5"
                    name=""
                    data-next="digit-6"
                    data-previous="digit-4"
                  />
                  <input
                    value={code6}
                    onChange={handleChange1("code6")}
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    class="form-control"
                    required={true}
                    maxLength="1"
                    type="text"
                    // minLength={1}
                    // type="number"
                    id="digit-6"
                    name=""
                    data-previous="digit-5"
                  />
                </div>
              </div>

              <div className="col-sm-8 mx-auto pt-4">
                <button
                  type="submit"
                  className="btn btn-primary btn-block mb-4"
                >
                  Verify OTP
                </button>
                <p style={{ color: "red" }}>{error}</p>
                {/* <button type="submit" className="btn btn-primary btn-block mb-4"></button> */}
              </div>
            </form>
            <div className="text-center mb-3">
              <span className="text-gray">Didn’t receive OTP? </span>{" "}
              <button onClick={resendotp} className="btn text-warning">
                Resend
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangeMobileNumber;

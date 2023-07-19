import React, { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import "../style/css/plugins.css";
import { NavLink } from "react-router-dom";
import { useToasts } from "react-toast-notifications";
import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props";
import GoogleLogin from "react-google-login";

import "../style/css/custom.css";
import "../style/css/modal.scss";
import { Modal } from "react-bootstrap";
import md5 from "md5";
import axios from "../Api/axios-auth";
import { REGISTER_NEW_USER, LOGIN_USER, BASE_URL } from "../Api/constants";
import {
  loginSuccess,
  authenticated,
  signupmobile,
  loginState,
} from "../actions/login";
const LoginRegister = () => {
  const { addToast } = useToasts();

  const dispatch = useDispatch();
  const [signup, setSignup] = useState({
    userEmail: "",
    userName: "",
    mobile: "",
    password: "",
    confirmpassword: "",
    firstName: "",
    lastName: "",
  });
  const [loginMobile, setloginMobile] = useState("");
  const [error, seterror] = useState("");
  const [message, setMessage] = useState("");
  const [modalShow, setModalShow] = useState("");
  const [modalShow1, setModalShow1] = useState("");

  const [error1, setError1] = useState("");
  const [error2, setError2] = useState("");
  const {
    userEmail,
    userName,
    mobile,
    password,
    firstName,
    lastName,
    confirmpassword,
  } = signup;
  const [passwordHide, setPasswordHide] = useState(true);
  const [passwordHide1, setPasswordHide1] = useState(true);
  const [loginPopup, setLoginPopup] = useState(false);
  const passwordShow1 = () => {
    setPasswordHide1(false);
  };
  const responseFacebook = (facebook_response) => {
    console.log("facebook res", facebook_response);
    if (!facebook_response.error) {
      async function fetchdata() {
        let request_body = {
          // "provider": "facebook",
          access_token: facebook_response.accessToken,
        };
        axios
          .post("/social/auth/facebook", request_body)
          .then(async (response) => {
            let res = JSON.parse(response.data);
            console.log("RES--facebook auth", res);
            if (res.success === true) {
              // localStorage.setItem("user", JSON.stringify(res));
              localStorage.setItem("accesstoken", res.sessionId);

              localStorage.setItem(
                "userData",
                JSON.stringify(res.data.profile)
              );
              // setLoginPopup(true);
              handleClick();

              dispatch(loginSuccess(true));
              dispatch(authenticated(true));
              addToast("Login Successful", {
                appearance: "success",
                autoDismiss: true,
              });
            }
          })
          .then(() => {
            // document
            //   .getElementById("submitBtn")
            //   .setAttribute("data-bs-dismiss", "offcanvas");
            // console.log("yahacodepohocha", cartList, cartListObj);
          })

          .catch((error) => {
            console.log(error);
          });
      }
      fetchdata();
    }
  };

  const passwordShowHide1 = () => {
    setPasswordHide1(true);
  };
  const passwordShow = () => {
    setPasswordHide(false);
  };
  const passwordShowHide = () => {
    setPasswordHide(true);
  };
  const [signin, setSignin] = useState({
    loginId: "",
    loginPassword: "",
  });
  const responseGoogle = (google_response) => {
    console.log("GOOGLE sign in RESPONSE", google_response);
    if (!google_response.error) {
      async function fetchdata() {
        let request_body = {
          // provider: "google-oauth2",
          access_token: google_response.accessToken,
        };
        // dispatch(loginUser(request_body))
        // dispatch(login(request_body));
        // axiosInstance.post("https://backend.kaiindiaonline.com/social/auth/google",request_body)
        axios
          .post("/social/auth/google", request_body)
          .then(async (response) => {
            let res = JSON.parse(response.data);
            console.log("RES--google auth", res);
            if (res.success === true) {
              localStorage.setItem("accesstoken", res.sessionId);
              localStorage.setItem(
                "userData",
                JSON.stringify(res.data.profile)
              );
              // setLoginPopup(true);
              handleClick();

              dispatch(loginSuccess(true));
              dispatch(authenticated(true));
              addToast("Login Successful", {
                appearance: "success",
                autoDismiss: true,
              });
            }
          })
          .then(() => {
            // document
            //   .getElementById("submitBtn")
            //   .setAttribute("data-bs-dismiss", "offcanvas");
            // console.log("yahacodepohocha", cartList, cartListObj);
          })

          .catch((error) => {
            console.log(error);
          });
      }
      fetchdata();
    }
  };
  const handleChange = (name) => (event) => {
    setSignin({ ...signin, error: false, [name]: event.target.value });
  };
  const myRefname = useRef(null);
  const myRefname1 = useRef(null);
  const myRefname2 = useRef(null);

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
  const handleClick2 = () => {
    // myRefname.current.focus();
    myRefname2.current.dispatchEvent(
      new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      })
    );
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

      //          if (res.message === "Link sent") {
      //            setMessage("Email Activation Link Has Been Sent.Please Click On the Link Recieved On Your Email To Verify It")
      //            setModalShow1(true)

      //   } else {

      //   }

      // })
      .catch((err) => console.log(err));
  };
  const resendotp1 = (login) => {
    let obj = {
      countryCode: "+91",
      mobileNumber: login,
    };
    axios
      .post("/login/loginOTP", obj)
      .then((response) => {
        let res = JSON.parse(response.data);

        if (res.success === true) {
          // alert("OTP Sent Successfully")
          dispatch(signupmobile(login));

          dispatch(loginState(true));
          setError1("");
          setError2("");
          setPasswordHide(true);
          setPasswordHide1(true);
          setSignup({
            userEmail: "",
            userName: "",
            mobile: "",
            password: "",
            confirmpassword: "",
            firstName: "",
            lastName: "",
          });
          setSignin({ loginId: "", loginPassword: "" });
          handleClick2();
          // setModalShow4(false);
          window.reload();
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
  const resendotp = (event) => {
    event.preventDefault();

    let obj = {
      countryCode: "+91",
      mobileNumber: loginMobile,
    };
    axios
      .post("/login/loginOTP", obj)
      .then((response) => {
        let res = JSON.parse(response.data);

        if (res.success === true) {
          // alert("OTP Sent Successfully")
          dispatch(signupmobile(loginMobile));

          dispatch(loginState(true));
          setloginMobile("");
          handleClick2();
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
  const handleChange1 = (name) => (event) => {
    if (name === "mobile") {
      if (event.target.value.length <= 10) {
        setSignup({ ...signup, error: false, [name]: event.target.value });
      }
    } else setSignup({ ...signup, error: false, [name]: event.target.value });
  };
  const handleSubmit1 = (event) => {
    event.preventDefault();
    if (password !== confirmpassword) {
      setError1("Passwords do not match");

      return 0;
    }
    let obj = {
      userEmail: userEmail,
      username: userName,
      password: md5(password),
      firstName: firstName,
      lastName: lastName,
      gender: "male",
      code: "+91",
      role: "customer",
      mobile: mobile,
    };
    axios
      .post(REGISTER_NEW_USER, obj)
      .then((Response) => {
        let res = JSON.parse(Response.data);
        console.log("rjha", res);
        if (res.success === true) {
          // localStorage.setItem("accesstoken", res.sessionId)
          // localStorage.setItem("userData", JSON.stringify(res.data.profile))
          // handleClick()
          dispatch(signupmobile(mobile));
          dispatch(loginState(false));
          setError1("");
          setError2("");
          setPasswordHide(true);
          setPasswordHide1(true);
          setSignup({
            userEmail: "",
            userName: "",
            mobile: "",
            password: "",
            confirmpassword: "",
            firstName: "",
            lastName: "",
          });
          setSignin({ loginId: "", loginPassword: "" });

          handleClick1();
          // dispatch(loginSuccess(true));
          // dispatch(authenticated(true));
          // window.location.reload()
        } else {
          setError1(res.message);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    let obj = {
      loginId: signin.loginId,
      password: md5(signin.loginPassword),
    };
    axios
      .post(LOGIN_USER, obj)
      .then((Response) => {
        let res = JSON.parse(Response.data);
        console.log("rjha", res);
        if (res.success === true) {
          if (
            res.data.profile.mobileVerified === false ||
            res.data.profile.emailVerified === false
          ) {
            resendotp1(res.data.profile.mobile);
          } else if (
            res.data.profile.mobileVerified === true ||
            res.data.profile.emailVerified === false
          ) {
            sendactivationlink(res.sessionId);
          } else if (
            res.data.profile.mobileVerified === false ||
            res.data.profile.emailVerified === true
          ) {
            console.log("--- resend-----");
            resendotp1(res.data.profile.mobile);
          } else if (
            res.data.profile.mobileVerified === true ||
            res.data.profile.emailVerified === true
          ) {
            if (res.data.profile.active === false) {
              setMessage("You have been banned from using this website");
              setModalShow1(true);
              return 0;
            }
            setError1("");
            setError2("");
            setPasswordHide(true);
            setPasswordHide1(true);
            setSignup({
              userEmail: "",
              userName: "",
              mobile: "",
              password: "",
              confirmpassword: "",
              firstName: "",
              lastName: "",
            });
            setSignin({ loginId: "", loginPassword: "" });
            localStorage.setItem("accesstoken", res.sessionId);
            localStorage.setItem("userData", JSON.stringify(res.data.profile));
            // setLoginPopup(true);
            handleClick();

            dispatch(loginSuccess(true));
            dispatch(authenticated(true));
            addToast("Login Successful", {
              appearance: "success",
              autoDismiss: true,
            });

            // dispatch(loginSuccess(true));
            // dispatch(authenticated(true));
            // window.location.reload()
          }
        } else {
          if (res.message === "User Does Not Exist") {
            setError2("User Does Not Exist");
            return 0;
          }
          setError2("Invalid Credentials");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const loginSuccessMessage = () => {
    setLoginPopup(false);
    dispatch(loginSuccess(true));
    dispatch(authenticated(true));
  };

  return (
    <>
      <Modal show={loginPopup} centered onHide={() => setLoginPopup(false)}>
        <Modal.Body className="p-0">
          <div className="modal-content custom-modal-content">
            <div className="modal-body custom-modal-body pt-0">
              <div className="text-center mt-4">
                <p className="text-success h6-max-xxs font-weight-bold">
                  Login Success
                </p>
                <h6 className="h6-max-xxs font-weight-medium">Thank You!</h6>
              </div>
            </div>
            <div className="col-sm-8 mx-auto mb-4">
              <button
                onClick={loginSuccessMessage}
                className="btn btn-primary btn-block mb-4"
              >
                Ok
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <div
        class="modal fade custom-modal"
        id="login-signup-modal"
        data-keyboard="false"
        data-backdrop="static"
        tabindex="-1"
        role="dialog"
        aria-labelledby="login-signup-modal-title"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content custom-modal-content">
            {modalShow === true ? (
              <div className="modal-bg">
                <div className="modal-success">
                  <span>{message}</span>
                  <br />
                  <button onClick={() => setModalShow(false)}>OK</button>
                </div>
              </div>
            ) : null}
            {modalShow1 === true ? (
              <div className="modal-bg">
                <div style={{ width: "89%" }} className="modal-success">
                  <span>{message}</span>
                  <br />
                  <button onClick={() => setModalShow1(false)}>OK</button>
                </div>
              </div>
            ) : null}
            <div className="border-bottom-0 d-flex justify-content-end modal-header py-0 pt-2">
              <NavLink to="/home" className="nav-link">
                {" "}
                <button
                  onClick={() => {
                    setError1("");
                    setError2("");
                    setPasswordHide(true);
                    setPasswordHide1(true);
                    setSignup({
                      userEmail: "",
                      userName: "",
                      mobile: "",
                      password: "",
                      confirmpassword: "",
                      firstName: "",
                      lastName: "",
                    });
                    setSignin({ loginId: "", loginPassword: "" });
                  }}
                  ref={myRefname}
                  type="button"
                  className="close"
                  data-dismiss="modal"
                  aria-label="Close"
                >
                  <span
                    onClick={() => {
                      setError1("");
                      setError2("");
                      setPasswordHide(true);
                      setPasswordHide1(true);
                      setSignup({
                        userEmail: "",
                        userName: "",
                        mobile: "",
                        password: "",
                        confirmpassword: "",
                        firstName: "",
                        lastName: "",
                      });
                      setSignin({ loginId: "", loginPassword: "" });
                    }}
                    className="text-warning ti-close"
                  />
                </button>
              </NavLink>
            </div>
            <div className="modal-body custom-modal-body pt-0">
              <ul
                className="nav nav-pills justify-content-center"
                id="pills-tab"
                role="tablist"
              >
                <li className="nav-item">
                  <a
                    onClick={() => {
                      setError1("");
                      setError2("");
                      setPasswordHide(true);
                      setPasswordHide1(true);
                      setSignup({
                        userEmail: "",
                        userName: "",
                        mobile: "",
                        password: "",
                        confirmpassword: "",
                        firstName: "",
                        lastName: "",
                      });
                      setSignin({ loginId: "", loginPassword: "" });
                    }}
                    className="nav-link active"
                    id="login-tab"
                    data-toggle="pill"
                    href="#login"
                    role="tab"
                    aria-controls="login"
                    aria-selected="true"
                  >
                    Login
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    onClick={() => {
                      setError1("");
                      setError2("");
                      setPasswordHide(true);
                      setPasswordHide1(true);
                      setSignup({
                        userEmail: "",
                        userName: "",
                        mobile: "",
                        password: "",
                        confirmpassword: "",
                        firstName: "",
                        lastName: "",
                      });
                      setSignin({ loginId: "", loginPassword: "" });
                    }}
                    className="nav-link"
                    id="signup-tab"
                    data-toggle="pill"
                    href="#signup"
                    role="tab"
                    aria-controls="signup"
                    aria-selected="false"
                  >
                    Signup
                  </a>
                </li>
              </ul>
              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade show active text-gray"
                  id="login"
                  role="tabpanel"
                  aria-labelledby="login-tab"
                >
                  <div className="social-icons text-socials d-flex justify-content-center align-items-center">
                    {/* <button className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="/assets/images/icons/facebook-icon.png" alt="" />
                  </button>
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                    <img src="/assets/images/icons/google-icon.png" alt="" />
                  </button> */}
                    {/* <FacebookLogin
                            appId="1572524456432227"
                            // appId="2699168020396898"
                            autoLoad={false}
                            fields="name,email,picture"
                            // onClick={componentClicked}
                            callback={responseFacebook}
                            render={(renderProps) => (
                              // <button onClick={renderProps.onClick}>This is my custom FB button</button>
                              // <button
                              //   data-bs-dismiss="offcanvas"
                              //   data-bs-target="#account"
                              //   onClick={renderProps.onClick}
                              //   className="btn btn-primary d-flex justify-content-center align-items-center text-white"
                              // >
                              //   <span className="d-flex text-lowercase justify-content-center align-items-center">
                              //     f
                              //   </span>
                              //   <img src="/assets/images/icons/facebook-icon.png" alt="" />
                              //   {" "}
                              //   Sign up with Facebook
                              // </button>
                             <button
                                data-bs-dismiss="offcanvas"
                               data-bs-target="#account"
                               onClick={renderProps.onClick} 
                             className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="/assets/images/icons/facebook-icon.png" alt="" />
                  </button> 
                            )}
                            /> */}
                    {/* <GoogleLogin
                            clientId="1066239017597-gipag2kii7e0fvtm7r5hssr79bvm600o.apps.googleusercontent.com"
                            onSuccess={responseGoogle}
                            onFailure={responseGoogle}
                            cookiePolicy={"single_host_origin"}
                            // buttonText="Login"
                            render={(renderProps) => (
                              // <button
                              //   data-bs-dismiss="offcanvas"
                              //   data-bs-target="#account"
                              //   id="googleButton1"
                              //   onClick={renderProps.onClick}
                              //   disabled={renderProps.disabled}
                              //   className="btn btn-info d-flex justify-content-center align-items-center text-white"
                              // >
                              //   <span className="d-flex justify-content-center align-items-center">
                              //     <i className="bi bi-google"></i>
                              //   </span>{" "}
                              //   Sign up with Google
                              // </button>
                              <button 
                                 data-bs-dismiss="offcanvas"
                                data-bs-target="#account"
                                id="googleButton1"
                                onClick={renderProps.onClick}
                                disabled={renderProps.disabled}
                              className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                              <img src="/assets/images/icons/google-icon.png" alt="" />
                            </button>
                            )}
                          /> */}
                  </div>
                  {/*Social Login */}
                  {/* <div className="or text-center">OR </div> */}
                  <form onSubmit={handleSubmit}>
                    <div className="form-group col-11 mx-auto pt-4">
                      <div className="input-group ">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fas fa-user" />
                          </div>
                        </div>
                        <input
                          value={signin.loginId}
                          type="text"
                          onChange={handleChange("loginId")}
                          required={true}
                          className="form-control"
                          placeholder="Email ID/Username"
                        />
                      </div>
                    </div>
                    <div className="form-group col-11 mx-auto pt-2 input-group-password pt-4">
                      <div className="input-group">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fas fa-lock" />
                          </div>
                        </div>
                        <input
                          value={signin.loginPassword}
                          type={passwordHide ? "password" : "text"}
                          onChange={handleChange("loginPassword")}
                          required={true}
                          className="form-control"
                          placeholder="Password"
                        />
                        <div
                          class="input-group-prepend"
                          style={{ height: "45px" }}
                        >
                          <div
                            class="input-group-text bg-white"
                            style={{ borderLeft: 0 }}
                          >
                            {passwordHide ? (
                              <i
                                className="fa fa-eye"
                                style={{
                                  color: "#a9a9a9",
                                  fontSize: "22px",
                                  cursor: "pointer",
                                }}
                                onClick={passwordShow}
                              ></i>
                            ) : (
                              <i
                                className="fa fa-eye-slash"
                                style={{
                                  color: "#a9a9a9",
                                  fontSize: "22px",
                                  cursor: "pointer",
                                }}
                                onClick={passwordShowHide}
                              ></i>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        style={{ display: "none" }}
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                      >
                        Login
                      </button>

                      <div className="d-flex justify-content-end pt-3 px-0">
                        <button
                          className="btn input-group-text text-warning pr-0"
                          data-target="#forget-password-modal"
                          data-toggle="modal"
                          data-dismiss="modal"
                          aria-expanded="false"
                          aria-controls="forget-password-modal-title"
                        >
                          {/* <span className="d-sm-none"><i className="fas fa-question-circle" /></span> */}
                          <span className=" d-sm-block">Forgot Password?</span>
                        </button>
                      </div>
                    </div>
                    {
                      <p
                        style={{
                          color: "red",
                          justifyContent: "center",
                          marginLeft: "120px",
                          alignItems: "center",
                        }}
                      >
                        {error2}
                      </p>
                    }
                    <div className="col-sm-8 mx-auto pt-3">
                      <button
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => {
                          setError1("");
                          setError2("");
                          setPasswordHide(true);
                          setPasswordHide1(true);
                          setSignup({
                            userEmail: "",
                            userName: "",
                            mobile: "",
                            password: "",
                            confirmpassword: "",
                            firstName: "",
                            lastName: "",
                          });
                          setSignin({ loginId: "", loginPassword: "" });
                        }}
                        className="btn btn-outline-primary btn-block mb-4 remove-active"
                        data-toggle="pill"
                        data-target="#login-with-otp"
                      >
                        Login with OTP
                      </button>
                    </div>
                  </form>
                </div>
                <div
                  className="tab-pane fade"
                  id="signup"
                  role="tabpanel"
                  aria-labelledby="signup-tab"
                >
                  <div className="social-icons text-socials d-flex justify-content-center align-items-center">
                    {/* <button className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="/assets/images/icons/facebook-icon.png" alt="" />
                  </button>
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                    <img src="/assets/images/icons/google-icon.png" alt="" />
                  </button> */}
                    {/*<FacebookLogin
                            appId="1572524456432227"
                            // appId="2699168020396898"
                            autoLoad={false}
                            fields="name,email,picture"
                            // onClick={componentClicked}
                            callback={responseFacebook}
                            render={(renderProps) => (
                              // <button onClick={renderProps.onClick}>This is my custom FB button</button>
                              // <button
                              //   data-bs-dismiss="offcanvas"
                              //   data-bs-target="#account"
                              //   onClick={renderProps.onClick}
                              //   className="btn btn-primary d-flex justify-content-center align-items-center text-white"
                              // >
                              //   <span className="d-flex text-lowercase justify-content-center align-items-center">
                              //     f
                              //   </span>
                              //   <img src="/assets/images/icons/facebook-icon.png" alt="" />
                              //   {" "}
                              //   Sign up with Facebook
                              // </button>
                             <button
                                data-bs-dismiss="offcanvas"
                               data-bs-target="#account"
                               onClick={renderProps.onClick} 
                             className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="/assets/images/icons/facebook-icon.png" alt="" />                   
                  </button> 
                            )}
                            />*/}
                    {}
                    {/* <GoogleLogin
                            clientId="1066239017597-gipag2kii7e0fvtm7r5hssr79bvm600o.apps.googleusercontent.com"
                            onSuccess={responseGoogle}
                            onFailure={responseGoogle}
                            cookiePolicy={"single_host_origin"}
                            // buttonText="Login"
                            render={(renderProps) => (
                              // <button
                              //   data-bs-dismiss="offcanvas"
                              //   data-bs-target="#account"
                              //   id="googleButton1"
                              //   onClick={renderProps.onClick}
                              //   disabled={renderProps.disabled}
                              //   className="btn btn-info d-flex justify-content-center align-items-center text-white"
                              // >
                              //   <span className="d-flex justify-content-center align-items-center">
                              //     <i className="bi bi-google"></i>
                              //   </span>{" "}
                              //   Sign up with Google
                              // </button>
                              <button 
                                 data-bs-dismiss="offcanvas"
                                data-bs-target="#account"
                                id="googleButton1"
                                onClick={renderProps.onClick}
                                disabled={renderProps.disabled}
                              className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                              <img src="/assets/images/icons/google-icon.png" alt="" />
                            </button>
                            )}
                          /> */}
                  </div>
                  {/*Social Login */}
                  {/* <div className="or text-center">OR </div> */}
                  <form onSubmit={handleSubmit1}>
                    <div className="row px-3">
                      <div className="form-group col-6 mx-auto pt-2">
                        <div className="input-group">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i className="fas fa-user" />
                            </div>
                          </div>
                          <input
                            value={firstName}
                            required={true}
                            onChange={handleChange1("firstName")}
                            type="text"
                            className="form-control mobileInput"
                            placeholder="First Name"
                          />
                        </div>
                      </div>
                      <div className="form-group col-6 mx-auto pt-2">
                        <div className="input-group">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i className="fas fa-user" />
                            </div>
                          </div>
                          <input
                            value={lastName}
                            required={true}
                            onChange={handleChange1("lastName")}
                            type="text"
                            className="form-control mobileInput"
                            placeholder="Last Name"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="row px-3">
                      <div className="form-group col-12 mx-auto pt-2">
                        <div className="input-group">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i className="fas fa-mobile" />
                            </div>
                          </div>
                          <input
                            name="phoneNumber"
                            id="phoneNumber"
                            title="Please use a 10 digit telephone number with no dashes or dots"
                            // pattern="[0-9]{10}"
                            onKeyDown={(e) => {
                              if (
                                e.target.value.length === 0 &&
                                !/[6-9]/.test(e.key)
                              ) {
                                e.preventDefault();
                              }
                            }}
                            maxLength={10}
                            minLength={10}
                            value={mobile}
                            required={true}
                            onChange={handleChange1("mobile")}
                            type="tel"
                            className="form-control mobileInput"
                            placeholder="Mobile Number"
                          />
                        </div>
                      </div>
                      <div className="form-group col-12 mx-auto pt-2">
                        <div className="input-group">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i className="fas fa-user" />
                            </div>
                          </div>
                          <input
                            value={userName}
                            required={true}
                            onChange={handleChange1("userName")}
                            type="text"
                            className="form-control mobileInput"
                            placeholder="Username"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-12 mx-auto pt-2">
                      <div className="input-group">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fas fa-envelope" />
                          </div>
                        </div>
                        <input
                          value={userEmail}
                          required={true}
                          type="text"
                          pattern="^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$"
                          title="Please Enter Valid Email"
                          onChange={handleChange1("userEmail")}
                          className="form-control mobileInput"
                          placeholder="Email ID"
                        />
                      </div>
                    </div>

                    <div className="form-group col-12 mx-auto pt-2 input-group-password">
                      <div className="input-group">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fas fa-lock" />
                          </div>
                        </div>
                        <input
                          value={password}
                          required={true}
                          onChange={handleChange1("password")}
                          type={passwordHide ? "password" : "text"}
                          className="form-control mobileInput"
                          placeholder="Password"
                        />
                        <div
                          class="input-group-prepend"
                          style={{ height: "45px" }}
                        >
                          <div
                            class="input-group-text bg-white"
                            style={{ borderLeft: 0 }}
                          >
                            {passwordHide ? (
                              <i
                                className="fa fa-eye"
                                style={{
                                  color: "#a9a9a9",
                                  fontSize: "22px",
                                  cursor: "pointer",
                                }}
                                onClick={passwordShow}
                              ></i>
                            ) : (
                              <i
                                className="fa fa-eye-slash"
                                style={{
                                  color: "#a9a9a9",
                                  fontSize: "22px",
                                  cursor: "pointer",
                                }}
                                onClick={passwordShowHide}
                              ></i>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-12 mx-auto pt-2 input-group-password">
                      <div className="input-group">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fas fa-lock" />
                          </div>
                        </div>
                        <input
                          value={confirmpassword}
                          required={true}
                          onChange={handleChange1("confirmpassword")}
                          type={passwordHide1 ? "password" : "text"}
                          className="form-control mobileInput"
                          placeholder="Confirm Password"
                        />
                        <div
                          class="input-group-prepend"
                          style={{ height: "45px" }}
                        >
                          <div
                            class="input-group-text bg-white"
                            style={{ borderLeft: 0 }}
                          >
                            {passwordHide1 ? (
                              <i
                                className="fa fa-eye"
                                style={{
                                  color: "#a9a9a9",
                                  fontSize: "22px",
                                  cursor: "pointer",
                                }}
                                onClick={passwordShow1}
                              ></i>
                            ) : (
                              <i
                                className="fa fa-eye-slash"
                                style={{
                                  color: "#a9a9a9",
                                  fontSize: "22px",
                                  cursor: "pointer",
                                }}
                                onClick={passwordShowHide1}
                              ></i>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-8 mx-auto pt-3">
                      <button
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                      >
                        Signup
                      </button>
                      <button
                        style={{ display: "none" }}
                        ref={myRefname1}
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                        data-target="#change-mobile-number-modal"
                        data-toggle="modal"
                        aria-expanded="false"
                        aria-controls="change-mobile-number-modal-title"
                        data-dismiss="modal"
                        aria-label="Close"
                      >
                        Receive OTP
                      </button>

                      {
                        <p
                          style={{
                            color: "red",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          {error1}
                        </p>
                      }
                    </div>
                  </form>
                </div>
                <div
                  className="tab-pane fade"
                  id="login-with-otp"
                  role="tabpanel"
                  aria-labelledby="login-with-otp-tab"
                >
                  <div className="social-icons text-socials d-flex justify-content-center align-items-center">
                    {
                      <button className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                        <img
                          src="/assets/images/icons/facebook-icon.png"
                          alt=""
                        />
                      </button>
                    }
                    {/*<FacebookLogin
                            appId="1572524456432227"
                            // appId="2699168020396898"
                            autoLoad={false}
                            fields="name,email,picture"
                            // onClick={componentClicked}
                            callback={responseFacebook}
                            render={(renderProps) => (
                              // <button onClick={renderProps.onClick}>This is my custom FB button</button>
                              // <button
                              //   data-bs-dismiss="offcanvas"
                              //   data-bs-target="#account"
                              //   onClick={renderProps.onClick}
                              //   className="btn btn-primary d-flex justify-content-center align-items-center text-white"
                              // >
                              //   <span className="d-flex text-lowercase justify-content-center align-items-center">
                              //     f
                              //   </span>
                              //   <img src="/assets/images/icons/facebook-icon.png" alt="" />
                              //   {" "}
                              //   Sign up with Facebook
                              // </button>
                             <button
                                data-bs-dismiss="offcanvas"
                               data-bs-target="#account"
                               onClick={renderProps.onClick} 
                             className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="/assets/images/icons/facebook-icon.png" alt="" />
                  </button> 
                            )}
                            /> */}
                    {/* <GoogleLogin
                            clientId="1066239017597-gipag2kii7e0fvtm7r5hssr79bvm600o.apps.googleusercontent.com"
                            onSuccess={responseGoogle}
                            onFailure={responseGoogle}
                            cookiePolicy={"single_host_origin"}
                            // buttonText="Login"
                            render={(renderProps) => (
                              // <button
                              //   data-bs-dismiss="offcanvas"
                              //   data-bs-target="#account"
                              //   id="googleButton1"
                              //   onClick={renderProps.onClick}
                              //   disabled={renderProps.disabled}
                              //   className="btn btn-info d-flex justify-content-center align-items-center text-white"
                              // >
                              //   <span className="d-flex justify-content-center align-items-center">
                              //     <i className="bi bi-google"></i>
                              //   </span>{" "}
                              //   Sign up with Google
                              // </button>
                              <button 
                                 data-bs-dismiss="offcanvas"
                                data-bs-target="#account"
                                id="googleButton1"
                                onClick={renderProps.onClick}
                                disabled={renderProps.disabled}
                              className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                              <img src="/assets/images/icons/google-icon.png" alt="" />
                            </button>
                            )}
                            />*/}
                  </div>
                  {/*Social Login */}
                  <div className="text-light-gray text-center">OR </div>
                  <form onSubmit={resendotp}>
                    <div className="form-group col-11 mx-auto pt-4">
                      <div className="input-group mb-4">
                        <div className="input-group-prepend">
                          <div className="input-group-text">
                            <i className="fas fa-mobile-alt" />
                          </div>
                        </div>
                        <input
                          name="phoneNumber"
                          id="phoneNumber"
                          title="Please use a 10 digit telephone number with no dashes or dots"
                          // pattern="[0-9]{10}"
                          maxLength={10}
                          minLength={10}
                          value={loginMobile}
                          required={true}
                          onChange={(e) => {
                            setloginMobile(e.target.value);
                            seterror("");
                          }}
                          onKeyDown={(e) => {
                            if (
                              e.target.value.length === 0 &&
                              !/[6-9]/.test(e.key)
                            ) {
                              e.preventDefault();
                            }
                          }}
                          type="tel"
                          className="form-control mobileInput"
                          placeholder="Mobile Number(10 digits)"
                        />
                      </div>
                    </div>
                    <div className="col-sm-8 mx-auto pt-3">
                      <button
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                      >
                        Login Using OTP
                      </button>

                      <button
                        style={{ display: "none" }}
                        ref={myRefname2}
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                        data-target="#change-mobile-number-modal"
                        data-toggle="modal"
                        aria-expanded="false"
                        aria-controls="change-mobile-number-modal-title"
                        data-dismiss="modal"
                        aria-label="Close"
                      >
                        Login Using OTP
                      </button>
                      <p style={{ color: "red" }}>{error}</p>
                      <button
                        onClick={() => {
                          setloginMobile("");
                          seterror("");
                        }}
                        className="btn btn-outline-primary  remove-active btn-block mb-4"
                        data-toggle="pill"
                        data-target="#login"
                      >
                        Back
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginRegister;

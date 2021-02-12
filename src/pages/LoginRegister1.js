import React, { useState,useRef } from 'react';
import { useDispatch } from 'react-redux';
import '../style/css/custom.css'
import md5 from 'md5';
import axios from '../Api/axios-auth'
import { REGISTER_NEW_USER,LOGIN_USER } from '../Api/constants';
import { loginSuccess, authenticated } from "../actions/login"
import Modal from 'react-bootstrap/Modal'

const LoginRegister1 = () => {
  const dispatch = useDispatch();
  
    const [isOpenModal, setIsOpenModal]=useState(false);
    const [isOpenSignin, setIsOpenSignin]=useState(false);
  const [signup, setSignup] = useState({
    userEmail: '',
    userName: "",
    mobile: '',
    password: '',
    firstName: '',
    lastName: ''
  });
  const [error1, setError1] = useState('');
  const [error2, setError2] = useState('');
  const { userEmail, userName, mobile, password, firstName, lastName } = signup;
  const [passwordHide, setPasswordHide] = useState(true);
  const passwordShow = () => {
    setPasswordHide(false);
  }
  const passwordShowHide = () => {
    setPasswordHide(true);
  }
  const [signin, setSignin] = useState({
    loginId: '',
    loginPassword: ''
  });
  const handleChange = (name) => (event) => {
    setSignin({ ...signin, error: false, [name]: event.target.value });
    setError2('');
  };
  const myRefname = useRef(null);
  const handleClick = () => {
    // myRefname.current.focus();
    myRefname.current.dispatchEvent(
      new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      }),
    );
  }
  const handleChange1 = (name) => (event) => {
        setSignup({ ...signup, error: false, [name]: event.target.value });
        setPhoneError("");
  };

const [phoneError, setPhoneError]=useState("");

  const handleSubmit1 = (event) => {
    event.preventDefault();


  if(mobile.length!==10){
    setPhoneError("Mobile Number Should be 10 Digits")
    return 0;
  }

    let obj = {
      "userEmail": userEmail,
      "username": userName,
      "password": md5(password),
      "firstName": firstName,
      "lastName": lastName,
       "gender":"male",
      "code": "+91",
      "mobile": mobile,
      "role":"customer"
    }
    axios
      .post(REGISTER_NEW_USER, obj)
      .then((Response) => {
        let res = JSON.parse(Response.data);
       console.log("rjha",res)
        if (res.success === true) {
          localStorage.setItem("accesstoken", res.sessionId)
          localStorage.setItem("userData", JSON.stringify(res.data.profile))
          handleClick()
          setIsOpenModal(true);
        
        } else {
          setError1(res.message)

        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSubmit= (event) => {
    event.preventDefault();
    let obj = {
      "loginId": signin.loginId,
      "password": md5(signin.password),
  
    }
    axios
      .post(LOGIN_USER, obj)
      .then((Response) => {
        let res = JSON.parse(Response.data);
       console.log("rjha",res)
        if (res.success === true) {
          localStorage.setItem("accesstoken", res.sessionId)
          localStorage.setItem("userData", JSON.stringify(res.data.profile))
          handleClick()
          setIsOpenSignin(true);
        
        } else {
          setError2(res.message)

        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

 const closeModal = () => {
        dispatch(loginSuccess(true));
        dispatch(authenticated(true));
        setIsOpenModal(false);
        window.location.reload()
    }

  const closeModalSignin = () => {
        dispatch(loginSuccess(true));
        dispatch(authenticated(true));
         setIsOpenSignin(false);
        window.location.reload()
    }



const maxLengthCheck = (object) => {
    if (object.target.value.length > object.target.maxLength) {
      object.target.value = object.target.value.slice(0, object.target.maxLength)
    }
  }


  return (
    <>
    <div className="modal fade custom-modal" id="login-signup-modal" tabIndex={-1} role="dialog" aria-labelledby="login-signup-modal-title" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content custom-modal-content">
          <div className="modal-header border-bottom-0">
            <button ref={myRefname} type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>
          </div>
          <div className="modal-body custom-modal-body pt-0">
            <ul className="nav nav-pills mb-3 justify-content-center" id="pills-tab" role="tablist">
              <li className="nav-item">
                <a className="nav-link active" id="login-tab" data-toggle="pill" href="#login" role="tab" aria-controls="login" aria-selected="true">Login</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" id="signup-tab" data-toggle="pill" href="#signup" role="tab" aria-controls="signup" aria-selected="false">Signup</a>
              </li>
            </ul>
            <div className="tab-content" id="pills-tabContent">
              <div className="tab-pane fade show active text-gray" id="login" role="tabpanel" aria-labelledby="login-tab">
                <div className="social-icons text-socials d-flex justify-content-center align-items-center">
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="assets/images/icons/facebook-icon.png" alt="" />
                  </button>
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                    <img src="assets/images/icons/google-icon.png" alt="" />
                  </button>
                </div>{/*Social Login */}
                <div className="text-light-gray text-center py-4">OR </div>
                <form onSubmit={handleSubmit}>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-user" />
                        </div>
                      </div>
                      <input type="email" onChange={handleChange('loginId')} required={true} className="form-control" placeholder="Email ID" />
                    </div>
                  </div>
                  <div className="form-group col-11 mx-auto pt-3 input-group-password">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-lock" />
                        </div>
                      </div>
                      <input type={passwordHide ? "password" : "text"} onChange={handleChange('password')} required={true} className="form-control" placeholder="Password" />
                      <div className="input-group-prepend" style={{ height: '45px' }}>
                        <div className="input-group-text bg-white" style={{ borderLeft: 0 }}>{passwordHide ? <i className="fa fa-eye" style={{ color: '#a9a9a9', fontSize: '22px', cursor: 'pointer' }} onClick={passwordShow}></i> : <i className="fa fa-eye-slash" style={{ color: '#a9a9a9', fontSize: '22px', cursor: 'pointer' }} onClick={passwordShowHide}></i>}</div>
                      </div>
                     
                    </div>
                    <div >
                        <button className="btn input-group-text text-warning" data-target="#forget-password-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="forget-password-modal-title">
                          {/* <span className="d-sm-none"><i className="fas fa-question-circle" /></span> */}
                          <span className=" d-sm-block">Forgot Password?</span>
                        </button>
                      </div>
                  </div>
                  {<p style={{color:"red",justifyContent:"center",marginLeft:"70px",alignItems:"center"}}>{error2}</p>}
                  <div className="col-sm-8 mx-auto pt-3">
                    <button type="submit" className="btn btn-primary btn-block mb-4">Login</button>
                    <button className="btn btn-outline-primary btn-block mb-4 remove-active" data-toggle="pill" data-target="#login-with-otp">Login with OTP</button>
                  </div>
                </form>
              </div>
              <div className="tab-pane fade" id="signup" role="tabpanel" aria-labelledby="signup-tab">
                <div className="social-icons text-socials d-flex justify-content-center align-items-center">
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="assets/images/icons/facebook-icon.png" alt="" />
                  </button>
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                    <img src="assets/images/icons/google-icon.png" alt="" />
                  </button>
                </div>{/*Social Login */}
                <div className="text-light-gray text-center py-4">OR </div>
                <form onSubmit={handleSubmit1}>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-user" />
                        </div>
                      </div>
                      <input required={true} onChange={handleChange1('firstName')} type="text" className="form-control" placeholder="First Name" />
                    </div>
                  </div>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-user" />
                        </div>
                      </div>
                      <input required={true} onChange={handleChange1('lastName')} type="text" className="form-control" placeholder="Last Name" />
                    </div>
                  </div>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-mobile" />
                        </div>
                      </div>
                      <input
                      maxLength={10}
                      value={mobile}
                      required={true}
                      onChange={handleChange1('mobile')}
                      type="number"
                      className="form-control"
                      placeholder="Mobile Number"
                      onInput={maxLengthCheck}
                       onKeyDown={e => /[+\-.,]$/.test(e.key) && e.preventDefault()} 
                      />
                    </div>
                    <i style={{color:'red'}}>{phoneError}</i>
                  </div>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-envelope" />
                        </div>
                      </div>
                      <input required={true} type="email" onChange={handleChange1('userEmail')}  className="form-control" placeholder="Email ID" />
                    </div>
                  </div>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-user" />
                        </div>
                      </div>
                      <input required={true} onChange={handleChange1('userName')} type="text" className="form-control" placeholder="Username" />
                    </div>
                  </div>
                  <div className="form-group col-11 mx-auto pt-3 input-group-password">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-lock" />
                        </div>
                      </div>
                      <input required={true} onChange={handleChange1("password")} type={passwordHide ? "password" : "text"} className="form-control" placeholder="Password" />
                      <div className="input-group-prepend" style={{ height: '45px' }}>
                        <div className="input-group-text bg-white" style={{ borderLeft: 0 }}>{passwordHide ? <i className="fa fa-eye" style={{ color: '#a9a9a9', fontSize: '22px', cursor: 'pointer' }} onClick={passwordShow}></i> : <i className="fa fa-eye-slash" style={{ color: '#a9a9a9', fontSize: '22px', cursor: 'pointer' }} onClick={passwordShowHide}></i>}</div>
                      </div>
                    </div>
                  </div>
                  {/* <div className="form-group col-11 mx-auto pt-3 input-group-password">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-lock" />
                        </div>
                      </div>
                      <input type="password" className="form-control" placeholder="Confirm Password" /> 
                    </div>
                  </div> */}
                  <div className="col-sm-8 mx-auto pt-3">
                    <button type="submit" className="btn btn-primary btn-block mb-4"  >Signup</button>
                    {<p style={{color:"red",justifyContent:"center",alignItems:"center"}}>{error1}</p>}
                  </div>
                </form>
              </div>
              <div className="tab-pane fade" id="login-with-otp" role="tabpanel" aria-labelledby="login-with-otp-tab">
                <div className="social-icons text-socials d-flex justify-content-center align-items-center">
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon facebook">
                    <img src="assets/images/icons/facebook-icon.png" alt="" />
                  </button>
                  <button className="btn d-flex align-items-center justify-content-center custom-social-icon google">
                    <img src="assets/images/icons/google-icon.png" alt="" />
                  </button>
                </div>{/*Social Login */}
                <div className="text-light-gray text-center py-4">OR </div>
                <form>
                  <div className="form-group col-11 mx-auto pt-3">
                    <div className="input-group mb-4">
                      <div className="input-group-prepend">
                        <div className="input-group-text">
                          <i className="fas fa-mobile-alt" />
                        </div>
                      </div>
                      <input type="text" className="form-control" placeholder="Mobile Number (10-digit)" />
                    </div>
                  </div>
                  <div className="col-sm-8 mx-auto pt-3">
                    <button type="submit" className="btn btn-primary btn-block mb-4" data-target="#change-mobile-number-modal" data-toggle="modal" aria-expanded="false" aria-controls="change-mobile-number-modal-title" data-dismiss="modal" aria-label="Close">Login Using OTP</button>
                    <button className="btn btn-outline-primary btn-block remove-active" data-toggle="pill" data-target="#login">Back</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>


{/* Modal open after signup success */}

<Modal
        show={isOpenModal}
        centered
      >
        <Modal.Body className="p-0">
        
        <div className="modal-content custom-modal-content">
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center my-4">
              <p className="text-success h6-max-xxs font-weight-bold">
                  Account Created successfully!
                </p>
              <h6 className="h6-max-xxs font-weight-medium">Verification link send on your email!</h6>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
             <button onClick={closeModal} className="btn btn-primary btn-block mb-4">Ok</button>
          </div>
        </div>
        </Modal.Body>
       
      </Modal>

      {/* Modal open after Signin success */}

<Modal
        show={isOpenSignin}
        centered
      >
        <Modal.Body className="p-0">
        
        <div className="modal-content custom-modal-content">
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center my-4">
              <p className="text-success h6-max-xxs font-weight-bold">
                  Login success!
                </p>
              <h6 className="h6-max-xxs font-weight-medium">Thank You!</h6>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
             <button onClick={closeModalSignin} className="btn btn-primary btn-block mb-4">Ok</button>
          </div>
        </div>
        </Modal.Body>
       
      </Modal>



    </>
  )
}

export default LoginRegister1;

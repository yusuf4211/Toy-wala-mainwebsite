import React,{useState,useRef} from 'react';
// import Layout from '../layout/LayoutTwo';
import axios from '../../Api/axios-auth'
import {loginState, signupmobile,verifyState } from "../../actions/login"
import { useDispatch, useSelector } from 'react-redux';
import '../../style/css/custom.css'
const AddMobileNumber = () => {
 
  const { LOADPROFILE } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [loginMobile,setloginMobile]=useState("")
  const[error,seterror]=useState("")
  const myRefname = useRef(null);

  console.log(LOADPROFILE?.mobile, "LOADPROFILELOADPROFILE")
 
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
  const resendotp=(event)=>{
    event.preventDefault();
    let obj = {
      "countryCode":"+91",
        "mobileNumber":loginMobile
    }
      axios.post('/profile/update-mobile', obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {
          // alert("OTP Sent Successfully")
          dispatch(signupmobile(loginMobile))
          dispatch(loginState(false))
          dispatch(verifyState(true))
          setloginMobile("")
          handleClick()
           // addToast("OTP Sent", { appearance: "success", autoDismiss: true });
           
        }
        else {
          seterror(res.message)
          // addToast(response.data.message, { appearance: "error", autoDismiss: true });
        }
    }).catch((error) => {
        console.log(error);
    }).then(() => {
        console.log("-----always executes");
    })
  }

  const maxLengthCheck = (object) => {
    if (object.target.value.length > object.target.maxLength) {
      object.target.value = object.target.value.slice(
        0,
        object.target.maxLength
      );
    }
  };

    return (
        <div className="modal fade custom-modal" data-keyboard="false" data-backdrop="static" id="add-mobile-number-modal" tabIndex={-1} role="dialog" aria-labelledby="add-mobile-number-modal-title" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content custom-modal-content">
            <div className="modal-header border-bottom-0">
              <button onClick={()=>{
                 setloginMobile("")
                 seterror("")
              }} type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span className="text-warning ti-close" />
              </button>
            </div>
            <div className="modal-body custom-modal-body pt-0">
              <div className="text-center pb-4 pt-2">
                <h6> Update your Mobile Number</h6>
              </div>
              <form onSubmit={resendotp} className>
                <div className="form-group col-11 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-mobile-alt" />
                      </div>
                    </div>
                    
                 <input 
                    name="phoneNumber" id="phoneNumber" title="Please use a 10 digit telephone number with no dashes or dots"
                     pattern="[0-9]{10}" 
                     placeholder={LOADPROFILE?.mobile}
                     onInput={maxLengthCheck}
                     onKeyDown={(e) =>
                          /[+\-.,]$/.test(e.key) && e.preventDefault()
                        }
                      maxLength={10} minLength={10} value={loginMobile} required={true} onChange={(e)=>{setloginMobile(e.target.value)
                      seterror("")}} type="number" className="form-control"  
                     />
                  </div>
                </div>
                <div className="col-sm-8 mx-auto pt-4">
                  
                <button type="submit" className="btn btn-primary btn-block mb-4" >Receive OTP</button>
                <p style={{color:"red"}}>{error}</p>
                  <button  onClick={()=>{setloginMobile("")
                  seterror("")}} ref={myRefname} type="submit" className="btn btn-primary btn-block mb-4 d-none" data-target="#change-mobile-number-modal" data-toggle="modal" aria-expanded="false" aria-controls="change-mobile-number-modal-title" data-dismiss="modal" aria-label="Close">Receive OTP</button>
                  
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
}

export default AddMobileNumber;

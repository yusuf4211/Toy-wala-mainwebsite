import React,{useState,useRef} from 'react';
// import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'
import md5 from "md5";
import { useToasts } from "react-toast-notifications";
import axios from '../Api/axios-auth'
import { Redirect} from 'react-router-dom';

const NewPassword = () => {
  const { addToast } = useToasts();
  const myRefname = useRef(null);
  const[message,setMessage]=useState("")
  const[modalShow,setModalShow]=useState("")
  const[modalShow1,setModalShow1]=useState("")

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
  const [resetpassword, setResetPassword] = useState({
    userEmail: '',
    token: '',
    newPassword: '',
    confirmPassword: ""
  });
  const getQueryVariable = (variable) => {
    var query = window.location.search.substring(1);
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
      var pair = vars[i].split("=");
      if (pair[0] === variable) { return pair[1]; }
    }
    return (false);
  }
  const {newPassword, confirmPassword } = resetpassword;

  const [redirect, setRedirect] = useState(false);

  const handleChange = name => event => {
    setResetPassword({ ...resetpassword, error: false, [name]: event.target.value });
  };

  const handleSubmit = event => {
    event.preventDefault();
    setResetPassword({ ...resetpassword, error: false, loading: true });
    if (newPassword.toString() !== confirmPassword.toString()) {
      setMessage("Password do not match")
      setModalShow(true)
    }
    else if (newPassword.length < 6) {
      setMessage("Password too short")
      setModalShow(true)
      
    }
    else {
      let obj = {
        "email": getQueryVariable('email'),
        "token": getQueryVariable('token'),
        "newPassword": md5(newPassword)
      }
      axios.post('/forgotpassword/password-reset', obj).then(response => {
        let res = JSON.parse(response.data)

        if (res.success === true) {
          setMessage("Password Reset successfully")
          setModalShow1(true)
        
           

        }
        else {
          addToast(res.message, { appearance: "error", autoDismiss: true });
        }

    }).catch((error) => {
        console.log(error);
    }).then(() => {
        console.log("-----always executes");
    })
    

    }


  };
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/`}/>
  }
    return (
      <div className="modal fade custom-modal" id="new-password-modal" tabIndex={-1} role="dialog" aria-labelledby="new-password-modal-title" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content custom-modal-content">
        {modalShow===true?( <div className="modal-bg">
      <div  style={{marginTop:"-18em"}} className="modal-success">
        <span>{message}</span><br/>
        <button onClick={()=>setModalShow(false)} >OK</button>
      </div>
    </div>):null} 
    {modalShow1===true?( <div className="modal-bg">
      <div  style={{marginTop:"-18em"}} className="modal-success">
        <span>{message}</span><br/>
        <button onClick={()=>{setModalShow1(false)
          handleClick()
          setRedirect(true)
        }} >OK</button>
      </div>
    </div>):null} 
          <div className="modal-header border-bottom-0">
            <button ref={myRefname} type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>
          </div>
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center pb-4 pt-2">
              <h6>Create New Password</h6>
            </div>
            <form onSubmit={handleSubmit} className>
              <div className="form-group col-11 pt-3 mx-auto">
                <div className="input-group mb-4">
                  <div className="input-group-prepend">
                    <div className="input-group-text">
                      <i className="fas fa-lock" />
                    </div>
                  </div>
                  <input  onChange={handleChange("newPassword")} type="password" className="form-control" placeholder="New Password" />
                </div>
              </div>
              <div className="form-group col-11 pt-3 mx-auto">
                <div className="input-group mb-4">
                  <div className="input-group-prepend">
                    <div className="input-group-text">
                      <i className="fas fa-lock" />
                    </div>
                  </div>
                  <input  onChange={handleChange("confirmPassword")} type="password" required={true} className="form-control" placeholder="Confirm Password" />
                </div>
              </div>
              <div className="col-sm-8 mx-auto pt-4">
                <button   type="submit"  className="btn btn-primary btn-block mb-4">Reset Password</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    )
}

export default NewPassword;

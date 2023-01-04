import React,{useState} from 'react';
// import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css';
import axiosauth from '../Api/axios-auth';

const ForgotPassword = () => {

  const [isOpenModal, setIsOpenModal]=useState(false);
  const [errorMsg, setErrorMsg]=useState("");
  const [sendEmail, setSendEmail] = useState({
    email: ''
  })
  const {email} = sendEmail;

  const handleChange=(e)=>{
    setSendEmail({...sendEmail, [e.target.name]:e.target.value})
    setErrorMsg("")
  }

const sendLink=(e)=>{
  e.preventDefault();
  let obj = {
    email: email
  };

  console.log("obj",obj);
  

  axiosauth.post('/forgotpassword/send-link', obj)
  .then(Response => {
      let res = JSON.parse(Response.data);
      // console.log("res", res)
      if (res.success === true) {
          console.log(res);
          setIsOpenModal(true);
      } else {
          setErrorMsg(res.message)
      }
    })
    .catch((error) => {
        console.log(error);
    })

}

    return (
      <>
      <div className="modal fade custom-modal" id="forget-password-modal" tabIndex={-1} role="dialog" aria-labelledby="forget-password-modal-title" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content custom-modal-content">
            <div className="modal-header border-bottom-0">
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span className="text-warning ti-close" />
              </button>
            </div>

          {!isOpenModal ?

            <div className="modal-body custom-modal-body pt-0">
              <div className="text-center pb-3 pt-2">
                <h6>Forgot password</h6>
              </div>
              <form onSubmit={sendLink} className>
                <div className="form-group col-11 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-envelope" />
                      </div>
                    </div>
                    <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter Your Mail ID"
                    onChange={handleChange}
                    />
                  </div>
                </div>
                <p className="text-danger text-center">{errorMsg}</p>
                <div className="col-sm-8 mx-auto pt-4">
                  <button type="submit" className="btn btn-primary btn-block mb-4" onClick={(e) => sendLink()}>Send Reset Link</button>
                  {/* <button type="submit" className="btn btn-primary btn-block mb-4" data-target="#reset-link-send-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="reset-link-send-modal-title">Send Reset Link</button> */}
                </div>
              </form>
            </div>
            :

          <>
            <div className="modal-body custom-modal-body pt-0">
            <div className="text-center my-4">
              <p className="text-gray h5 h6-max-xxs font-weight-normal">A new reset link has been sent to</p>
              <h5 className="h6-max-xxs font-weight-medium">{email}</h5>
            </div>
            </div>
            <div className="col-sm-8 mx-auto mb-4">
              <button type="submit" data-toggle="modal" data-dismiss="modal" className="btn btn-primary btn-block mb-4">Ok</button>
              {/* <button type="submit" className="btn btn-primary btn-block mb-4" data-target="#new-password-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="new-modal-title">Ok</button> */}
            </div>
        </>
        }

          </div>
        </div>
      </div>

      </>
    )
}

export default ForgotPassword;

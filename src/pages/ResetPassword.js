import React, {useState} from 'react';
import Layout from '../layout/LayoutOne';
import md5 from "md5";
import axios from '../Api/axios-auth';
import Modal from 'react-bootstrap/Modal'
import { Redirect } from "react-router-dom";

const ResetPassword = () => {

    const [errorMessage, seterrorMessage] = useState("");
    const [redirect, setRedirect] = useState(false);
    const [isOpenModal, setIsOpenModal]=useState(false);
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
      const { newPassword, confirmPassword } = resetpassword;
    
      const handleChange = (e) => {
        setResetPassword({ ...resetpassword, error: false, [e.target.name]: e.target.value });
      };
    
    
      const onSubmit = (e) => {
        e.preventDefault();
        setResetPassword({ ...resetpassword, error: false, loading: true });
        if (newPassword !== confirmPassword) {
          seterrorMessage("Password do not match")
    
        }
        else if (newPassword.length < 6) {
          seterrorMessage("Password too short")
    
        }
        else {
          let obj = {
            "email": getQueryVariable('email'),
            "token": getQueryVariable('token'),
            "newPassword": md5(newPassword)
          }
          axios.post('/forgotpassword/password-reset', obj).then(response => {
            let res = JSON.parse(response.data)
    console.log("reset response:", res)
            if (res.success === true) {
                setIsOpenModal(true);
              seterrorMessage(res.message)
            }
            else {
              seterrorMessage(res.message)
            }
    
          }).catch((error) => {
            console.log(error);
          }).then(() => {
            console.log("-----always executes");
          })
        }
      }


      const closeModal = () => {
        setRedirect(true);
      }


    return (
        <Layout>
            <div className="container">
                <main class="page-wrapper">
                
                <div className="row my-5">
                    <div className="col-md-5 col-12 m-auto card">

                        <div className="text-center pb-4 pt-4">
                        <h6>Creat New Password</h6>
                        </div>
                        <form onSubmit={onSubmit} className>
                            <div className="form-group col-11 pt-3 mx-auto">
                                <div className="input-group mb-4">
                                <div className="input-group-prepend">
                                    <div className="input-group-text">
                                    <i className="fas fa-lock" />
                                    </div>
                                </div>
                                <input
                                type="password"
                                className="form-control"
                                placeholder="New Password"
                                name="newPassword"
                                onChange={handleChange}
                                />
                                </div>
                            </div>
                            <div className="form-group col-11 pt-3 mx-auto">
                                <div className="input-group mb-4">
                                <div className="input-group-prepend">
                                    <div className="input-group-text">
                                    <i className="fas fa-lock" />
                                    </div>
                                </div>
                                <input
                                type="password"
                                className="form-control"
                                placeholder="Confirm Password"
                                name="confirmPassword"
                                onChange={handleChange}

                                />
                                </div>
                            </div>
                            <p className="text-danger text-center">{errorMessage}</p>
                            <div className="col-sm-8 mx-auto pt-4">
                                <button type="submit" className="btn btn-primary btn-block mb-4">Reset Password</button>
                            </div>
                        </form>
                    </div>
                    </div>

                </main>
            </div>



 <Modal
        show={isOpenModal}
        centered
      >
        <Modal.Body className="p-0">
        
        <div className="modal-content custom-modal-content">
          {/* <div className="modal-header border-bottom-0">
            <button type="button" onClick={handleClose} className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>

          </div> */}
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center my-4">
              <p className="text-success h6-max-xxs font-weight-bold">
                  Password has been changed successfully!
                </p>
              <h5 className="h6-max-xxs font-weight-medium">Thank you!</h5>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
             <button onClick={closeModal} className="btn btn-primary btn-block mb-4">Ok</button>
          </div>
        </div>
        </Modal.Body>
       
      </Modal>

      {redirect ? <Redirect to="/" /> : null}

        </Layout>
    )
}

export default ResetPassword

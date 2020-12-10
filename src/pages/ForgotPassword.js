import React from 'react';
// import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'
const ForgotPassword = () => {
    return (
      <div className="modal fade custom-modal" id="forget-password-modal" tabIndex={-1} role="dialog" aria-labelledby="forget-password-modal-title" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content custom-modal-content">
            <div className="modal-header border-bottom-0">
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span className="text-warning ti-close" />
              </button>
            </div>
            <div className="modal-body custom-modal-body pt-0">
              <div className="text-center pb-3 pt-2">
                <h6>Forgot password</h6>
              </div>
              <form className>
                <div className="form-group col-11 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-envelope" />
                      </div>
                    </div>
                    <input type="email" className="form-control" placeholder="Enter Your Mail ID" />
                  </div>
                </div>
                <div className="col-sm-8 mx-auto pt-4">
                  <button type="submit" className="btn btn-primary btn-block mb-4" data-target="#reset-link-send-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="reset-link-send-modal-title">Send Reset Link</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
}

export default ForgotPassword;

import React from 'react';
// import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'
const NewPassword = () => {
    return (
      <div className="modal fade custom-modal" id="new-password-modal" tabIndex={-1} role="dialog" aria-labelledby="new-password-modal-title" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content custom-modal-content">
          <div className="modal-header border-bottom-0">
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>
          </div>
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center pb-4 pt-2">
              <h6>Creat New Password</h6>
            </div>
            <form className>
              <div className="form-group col-11 pt-3 mx-auto">
                <div className="input-group mb-4">
                  <div className="input-group-prepend">
                    <div className="input-group-text">
                      <i className="fas fa-lock" />
                    </div>
                  </div>
                  <input type="password" className="form-control" placeholder="New Password" />
                </div>
              </div>
              <div className="form-group col-11 pt-3 mx-auto">
                <div className="input-group mb-4">
                  <div className="input-group-prepend">
                    <div className="input-group-text">
                      <i className="fas fa-lock" />
                    </div>
                  </div>
                  <input type="password" className="form-control" placeholder="Confirm Password" />
                </div>
              </div>
              <div className="col-sm-8 mx-auto pt-4">
                <button type="submit" className="btn btn-primary btn-block mb-4">Reset Password</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    )
}

export default NewPassword;

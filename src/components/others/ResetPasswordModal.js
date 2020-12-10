import React from 'react';
// import Layout from '../layout/LayoutTwo';
import '../../style/css/custom.css'
const ResetPasswordModal = () => {
    return (
      <div className="modal fade custom-modal" id="reset-link-send-modal" tabIndex={-1} role="dialog" aria-labelledby="reset-link-send-modal-title" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content custom-modal-content">
          <div className="modal-header border-bottom-0">
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>
          </div>
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center my-4">
              <p className="text-gray h5 h6-max-xxs font-weight-normal">A reset link has been sent to</p>
              <h5 className="h6-max-xxs font-weight-medium">shahsankmishra@abc.com</h5>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
            <button type="submit" className="btn btn-primary btn-block mb-4" data-target="#new-password-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="new-modal-title">Ok</button>
          </div>
        </div>
      </div>
    </div>
    )
}

export default ResetPasswordModal;

import React from 'react';
// import Layout from '../layout/LayoutTwo';
import '../../style/css/custom.css'
const AddMobileNumber = () => {
    return (
        <div className="modal fade custom-modal" id="add-mobile-number-modal" tabIndex={-1} role="dialog" aria-labelledby="add-mobile-number-modal-title" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content custom-modal-content">
            <div className="modal-header border-bottom-0">
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span className="text-warning ti-close" />
              </button>
            </div>
            <div className="modal-body custom-modal-body pt-0">
              <div className="text-center pb-4 pt-2">
                <h6>Add your Mobile Number</h6>
              </div>
              <form className>
                <div className="form-group col-11 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-mobile-alt" />
                      </div>
                    </div>
                    <input type="password" className="form-control" placeholder="Mobile Number" />
                  </div>
                </div>
                <div className="col-sm-8 mx-auto pt-4">
                  <button type="submit" className="btn btn-primary btn-block mb-4" data-target="#change-mobile-number-modal" data-toggle="modal" aria-expanded="false" aria-controls="change-mobile-number-modal-title" data-dismiss="modal" aria-label="Close">Receive OTP</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
}

export default AddMobileNumber;

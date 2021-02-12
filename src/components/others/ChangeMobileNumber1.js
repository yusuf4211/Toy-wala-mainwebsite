import React from 'react';
// import Layout from '../layout/LayoutTwo';
import '../../style/css/custom.css'
const ChangeMobileNumber1 = () => {
    return (
        <div className="modal fade custom-modal" id="change-mobile-number-modal" tabIndex={-1} role="dialog" aria-labelledby="change-mobile-number-modal-title" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content custom-modal-content">
            <div className="modal-body custom-modal-body p-4">
              <div className="d-flex align-items-center pb-4 mb-4 pt-2">
                <div className>
                  <button className="border-0 bg-none h5 text-warning" data-target="#login-signup-modal" data-toggle="modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-dismiss="modal" aria-label="Close"><i className="fas fa-chevron-left" /></button>
                </div>
                <div className="text-center col">
                  <p className="font-weigt-normal">Login Using OTP</p>
                </div>
              </div>
              <form method="get" className="digit-group" data-group-name="digits" data-autosubmit="false" autoComplete="off">
                <div className="mb-3 text-center">
                  <img src="assets/images/icons/mobile-message.png" alt="" />
                </div>
                <div className="text-center mx-auto text-gray">
                  Enter the 6-digit OTP sent to <br />
                  your Mobile number <span className="text-dark">+91 9899899890</span>
                </div>
                <div className="form-group col-11 pt-3 mx-auto">
                  <div className="d-flex justify-content-center mb-4">
                  <input className="form-control" type="text" id="digit-1" name="" data-next="digit-2" />
                  <input className="form-control" type="text" id="digit-2" name="" data-next="digit-3" data-previous="digit-1" />
                  <input className="form-control" type="text" id="digit-3" name="" data-next="digit-4" data-previous="digit-2" />
                  <input className="form-control" type="text" id="digit-4" name="" data-next="digit-5" data-previous="digit-3" />
                  <input className="form-control" type="text" id="digit-5" name="" data-next="digit-6" data-previous="digit-4" />
                  <input className="form-control" type="text" id="digit-6" name="" data-previous="digit-5" />

                  </div>
                </div>
                <div className="text-center mb-3">
                  <span className="text-gray">Didn’t receive OTP? </span> <button className="btn text-warning" data-target="#add-mobile-number-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">Resend
                  </button></div>
                <div className="col-sm-8 mx-auto pt-4">
                  <button type="submit" className="btn btn-primary btn-block mb-4">Verify OTP</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
}

export default ChangeMobileNumber1;

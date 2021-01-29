import React from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'

// import '../style/scss/custom.scss'



const Account = () => {
    return (
        <div className={localStorage.getItem("ActiveAccount")==="myAccount" ? "tab-pane fade show active" : "tab-pane fade "} id="my-account" role="tabpanel" aria-labelledby="my-account-tab">
        <div className="details" id="user-details">
          <div className="row">
            <div className="form-group col-auto order-max-xs-2">
              <div className="input-group input-group-lg disabled-true inputs user-name">
                <input type="text" className="form-control bg-none p-0" defaultValue="Shashank Mishra" size={18} aria-describedby="basic-addon1" />
                <div className="input-group-append">
                  <button type className="bg-none pb-1 border-0 text-danger save-details cancel"><i className="ti-close" /></button>
                  <button type className="bg-none pb-1 border-0 text-success save-details"><i className="ti-check" /></button>
                  <button type className="bg-none pb-1 border-0 text-warning edit-details"><i className="fas fa-edit" /></button>
                </div>
              </div>
            </div>
            <div className="col-sm col-max-xs-12 text-right order-max-xs-1">
              <button className="btn pt-0 pr-0 reset-password" data-target="#reset-password" data-target-dismis="#user-details"><span className="text-warning">Reset Password</span></button>
            </div>
          </div>
          <div className="row">
            <div className="form-group mb-0 col-auto">
              <div className="input-group user-phone inputs disabled-true pl-1 mb-3">
                <div className="input-group-prepend">
                  <span className="input-group-text bg-none p-0 pr-2">
                    <i className="fas fa-mobile-alt" />
                  </span>
                </div>
                <input type="tel" className="form-control bg-none p-0" defaultValue="+91 9899899890" maxLength={13} size={12} />
                <div className="input-group-append">
                  <button className="input-group-text bg-none pb-1 pl-2 p-0 text-warning" data-target="#add-mobile-number-modal" data-toggle="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">
                    <i className="fas fa-edit" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="form-group col-12">
              <div className="input-group user-email inputs disabled-true pl-1 mb-3">
                <div className="input-group-prepend">
                  <span className="input-group-text bg-none p-0 pr-2">
                    <i className="fas fa-envelope" />
                  </span>
                </div>
                <input type="email" className="form-control bg-none p-0" defaultValue="shashankmishra@abc.com" /> 
              </div>
            </div>
          </div>
          <div className="row">
            <div className="form-group col-12 inputs disabled-true user-bio">
              <label className="d-flex align-items-center"><span>Bio</span> 
                <button type className="bg-none pb-1 border-0 text-danger save-details cancel"><i className="ti-close" /></button>
                <button type className="bg-none pb-1 border-0 text-success save-details"><i className="ti-check" /></button>
                <button type className="bg-none pb-1 border-0 text-warning edit-details"><i className="fas fa-edit" /></button>
              </label>
              <textarea className="form-control bg-none px-4" rows={3} defaultValue={"Hi, I am Shanshank Mishra. I am a Software developer."} />
            </div>
          </div>
          <div className="row">
            <div className="col-12 mb-3 pt-3">
              <div className="card">
                <div className="card-header bg-light-gray border-bottom-0">
                  Current Order
                </div>
                <div className="card-body">
                  <p className="text-gray">You have not placed any order yet. <a href="puzzle.html" className="text-warning">Start Shopping!</a></p>
                </div>
              </div>  
            </div>
          </div>
        </div>
        <div className="reset-password d-none" id="reset-password">
          <div className="modal-body custom-modal-body p-0">
            <div className="d-flex">
              <div className>
                <button className="border-0 bg-none h5 text-warning reset-password-dismiss" data-target="#user-details" data-target-dismis="#reset-password"><i className="fas fa-chevron-left" /></button>
              </div>
            </div>
            <div className="modal-body custom-modal-body d-inline-block col-lg-5 col-md-6 pt-0">
              <div className="col-12 pb-3 pt-2">
                <h6>Reset Password</h6>
              </div>
              <form className>
                <div className="form-group col-12 pt-3 mx-auto">
                  <div className="input-group mb-4">
                    <div className="input-group-prepend">
                      <div className="input-group-text">
                        <i className="fas fa-lock" />
                      </div>
                    </div>
                    <input type="password" className="form-control" placeholder="New Password" />
                  </div>
                </div>
                <div className="form-group col-12 pt-3 mx-auto">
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

export default Account;

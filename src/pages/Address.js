import React from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'

// import '../style/scss/custom.scss'



const Address = () => {
    return (
        <div className={localStorage.getItem("ActiveAccount")==="myAddress" ? "tab-pane fade show active h-100" : "tab-pane fade h-100"} id="my-address" role="tabpanel" aria-labelledby="my-address-tab">
        <div className="h-100 d-none">
          <div className="text-center h-100 d-flex justify-content-center align-items-center">
            <div className="card-body">
              <h5 className="mb-4">You have not added your address</h5>
              <button type="button" className="btn btn-primary my-3" data-target="#add-delivery-address-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="add-delivery-address-modal-title">Add new Address</button>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="card bg-none">
              <div className="card-header bg-none p-0">
                <button className="btn btn-block bg-none py-3 d-flex" data-target="#add-delivery-address-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="add-delivery-address-modal-title">
                  <span className="add-icon-btn d-flex align-items-center justify-content-center rounded-circle border border-warning">
                    <i className="ti-plus" />
                  </span>
                  <span className="ml-3 text-warning">
                    Add New Address
                  </span>
                </button>
              </div>
              <div className="card-body">
                <div className="address-box">
                  <div className="address-card mb-2">
                    <div className="row">
                      <div className="col-auto col">
                        <i className="fas fa-home" />
                      </div>
                      <div className="address-card-edit order-md-3 col-sm-3 col-auto order-sm-3 ml-sm-0 ml-auto">
                        <button className="btn px-sm-3 p-1"><i className="fas fa-edit" /></button>
                        <button className="btn px-sm-3 p-1"><i className="fas fa-trash-alt" /></button>
                      </div>
                      <div className="address-card-content col-sm col-12 px-sm-0">
                        <p className="font-weight-medium">Delivery Address <span className="font-weight-normal">(Home)</span></p>
                        <div className="mb-3">
                          <div className="name">Shashank Mishra</div>
                          <div>House No. 888, Sector 55, Gurugram, Haryana , Pincode 122006</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="address-card mb-2">
                    <div className="row">
                      <div className="col-auto col">
                        <i className="fas fa-home" />
                      </div>
                      <div className="address-card-content col-sm col-12 px-sm-0">
                        <p className="font-weight-medium">Billing Address</p>
                        <div className="mb-3">
                          <div className="name">Shashank Mishra</div>
                          <div>House No. 888, Sector 55, Gurugram, Haryana , Pincode 122006</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="address-box">
                  <div className="address-card mb-2">
                    <div className="row">
                      <div className="col-auto col">
                        <i className="fas fa-home" />
                      </div>
                      <div className="address-card-edit order-md-3 col-sm-3 col-auto order-sm-3 ml-sm-0 ml-auto">
                        <button className="btn px-sm-3 p-1"><i className="fas fa-edit" /></button>
                        <button className="btn px-sm-3 p-1"><i className="fas fa-trash-alt" /></button>
                      </div>
                      <div className="address-card-content col-sm col-12 px-sm-0">
                        <p className="font-weight-medium">Delivery Address <span className="font-weight-normal">(Office)</span></p>
                        <div className="mb-3">
                          <div className="name">Shashank Mishra</div>
                          <div>House No. 888, Sector 55, Gurugram, Haryana , Pincode 122006</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="address-card mb-2">
                    <div className="row">
                      <div className="col-auto col">
                        <i className="fas fa-home" />
                      </div>
                      <div className="address-card-content col-sm col-12 px-sm-0">
                        <p className="font-weight-medium">Billing Address</p>
                        <div className="mb-3">
                          <div className="name">Shashank Mishra</div>
                          <div>House No. 888, Sector 55, Gurugram, Haryana , Pincode 122006</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default Address;

import React from 'react';
// import Layout from '../layout/LayoutTwo';
import '../../style/css/custom.css'
const DeliveryAddressModal1 = () => {
    return (
       
      <div className="modal fade custom-modal" id="add-delivery-address-modal" tabIndex={-1} role="dialog" aria-labelledby="add-delivery-address-modal-title" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content custom-modal-content">
          <div className="modal-header border-bottom-0">
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>
          </div>
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center pb-4 pt-2">
              <h5>Delivery Address</h5>
            </div>
            <form className>
              <div className="container-fluid">
                <div className="row px-3">
                  <div className="col-md-6">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="First Name" />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="Last Name" />
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="Flat / House No. / Office No." />
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="Landmark" />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="City" />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="Postal Code" />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <input type="text" className="form-control" placeholder="Country" />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group pt-3 mx-auto">
                      <div className="input-group mb-4">
                        <select className="custom-select" id="inlineFormCustomSelectPref">
                          <option selected>Select State</option>
                          <option value={1}>One</option>
                          <option value={2}>Two</option>
                          <option value={3}>Three</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 py-3 d-flex align-items-center">
                    <div className="custom-radio col">
                      <input type="radio" id="customRadioInline1" name="addressname" className="custom-radio-input " hidden />
                      <label className="custom-radio-label" htmlFor="customRadioInline1">Home</label>
                    </div>
                    <div className="custom-radio col">
                      <input type="radio" id="customRadioInline2" name="addressname" className="custom-radio-input" hidden />
                      <label className="custom-radio-label" htmlFor="customRadioInline2">Office</label>
                    </div>
                    <div className="custom-radio col">
                      <input type="radio" id="customRadioInline3" name="addressname" className="custom-radio-input" hidden />
                      <label className="custom-radio-label" htmlFor="customRadioInline3">Other</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group pt-3 mx-auto">
                      <div className="custom-control custom-checkbox">
                        <input type="checkbox" className="custom-checkbox-input" id="billing-delivery-same" data-target="#btn-add-billing-adress" data-target-dismis="#btn-go-to-billing-adress" hidden />
                        <label className="custom-checkbox-label ml-1 text-dark billing-delivery-same" htmlFor="billing-delivery-same">Billing Address same as Delivery Address</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-sm-8 mx-auto pt-4">
                <button type="submit" className="btn btn-primary mb-4 btn-block" id="btn-go-to-billing-adress" data-target="#add-billing-address-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="add-billing-address-modal-title">Next</button>
                <button type="submit" className="btn btn-primary btn-block mt-0 mb-4 d-none" id="btn-add-billing-adress">Add Address</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    )
}

export default DeliveryAddressModal1;

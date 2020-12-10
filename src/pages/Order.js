import React from 'react';
// import shopList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'

// import '../style/scss/custom.scss'
import AddMobileNumber from '../components/others/AddMobileNumber'
import ChangeMobileNumber from '../components/others/ChangeMobileNumber'
import DeliveryAddressModal from '../components/others/DeliveryAddressModal'
import BillingAddressModal from '../components/others/BillingAddressModal'
const Order = () => {
    return (
        <Layout>
           <div>
           <div className="py-3 bg-white">
        <div className="container px-sm-0">
          <div className="row">
            <div className="col-12">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb pl-0 h5 main-heading custom-breadcrumb">
                  <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
        <section className="py-0">
          <div className="container checkout px-sm-0">
            <div className="row">
              <div className="col-lg-9 py-3">
                <div className="card mb-3">
                  <div className="card-header bg-none d-flex justify-content-between w-100">
                    <div>
                      <span className="font-weight-medium">Phone Number</span>
                      <span className="text-success"><i className="fas fa-check-circle" /></span>
                    </div>
                    <div>
                      <button className="btn bg-none pb-1 pl-2 p-0 text-warning" data-target="#add-mobile-number-modal" data-toggle="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">
                        <i className="fas fa-edit" />
                      </button>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="d-none">
                      <p className="text-gray">Contact Number</p>
                      <h5 className="mb-3">Not Available</h5>
                      <button className="btn btn-primary mb-3" data-target="#add-mobile-number-modal" data-toggle="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">
                        Add Phone Number
                      </button>
                    </div>
                    <div className>
                      <p className="font-weight-medium">Contact Number</p>
                      <h5 className="mb-3 font-weight-normal">+91 989898763</h5>
                    </div>
                  </div>
                </div>
                <div className="card mb-3">
                  <div className="card-header bg-none d-flex justify-content-between w-100">
                    <div>
                      <span className="font-weight-medium">Address</span>
                      <span className="text-success"><i className="fas fa-check-circle" /></span>
                    </div>
                    <div>
                      <button className="btn bg-none pb-1 pl-2 p-0 text-warning" data-target="#add-delivery-address-modal" data-toggle="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">
                        <i className="fas fa-edit" />
                      </button>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className>
                      <div className="row mx-0">
                        <div className="col-md-6 col-12 px-0 mb-3">
                          <div className="card border-0">
                            <div className="card-body p-0 d-sm-flex">
                              <div>
                                <i className="fas fa-home" />
                              </div>
                              <div className="col-sm px-sm-3 px-0">
                                <span className="font-weight-medium">Delivery Address</span>
                                <span className="name d-block">Shashank Mishra</span>
                                <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-12 px-0 mb-3">
                          <div className="card border-0">
                            <div className="card-body p-0 d-sm-flex">
                              <div>
                                <i className="fas fa-home" />
                              </div>
                              <div className="col-sm px-sm-3 px-0">
                                <span className="font-weight-medium">Billing Address</span>
                                <span className="name d-block">Shashank Mishra</span>
                                <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className>
                      <button className="btn btn-block bg-none px-0 pb-3 pt-0 d-flex" data-target="#add-delivery-address-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="add-delivery-address-modal-title">
                        <span className="add-icon-btn d-flex align-items-center justify-content-center rounded-circle border border-warning">
                          <i className="ti-plus" />
                        </span>
                        <span className="ml-3 text-warning">
                          Add New Address
                        </span>
                      </button>
                      <div className="row">
                        <div className="col-md-6 col-12 mb-3">
                          <div className="card">
                            <div className="edit-right-top">
                              <button className="btn bg-none pb-1 pl-2 p-0 text-warning" data-target="#add-delivery-address-modal" data-toggle="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">
                                <i className="fas fa-edit" />
                              </button>
                            </div>
                            <div className="card-body d-sm-flex">
                              <div>
                                <i className="fas fa-home" />
                              </div>
                              <div className="col-sm px-sm-3 px-0">
                                <span className="font-weight-medium">Delivery Address</span>
                                <span className="name d-block">Shashank Mishra</span>
                                <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-12 mb-3">
                          <div className="card">
                            <div className="edit-right-top">
                              <button className="btn bg-none pb-1 pl-2 p-0 text-warning" data-target="#add-billing-address-modal" data-toggle="modal" aria-expanded="false" aria-controls="add-mobile-number-modal-title">
                                <i className="fas fa-edit" />
                              </button>
                            </div>
                            <div className="card-body d-sm-flex">
                              <div>
                                <i className="fas fa-home" />
                              </div>
                              <div className="col-sm px-sm-3 px-0">
                                <span className="font-weight-medium">Billing Address</span>
                                <span className="name d-block">Shashank Mishra</span>
                                <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <form action>
                        <div className="row ml-0">
                          <div className="custom-radio address-radio mb-3">
                            <input className="custom-radio-input" type="radio" name="delivery-address" id="delivery-address1" defaultValue="option1" hidden />
                            <label className="custom-radio-label" htmlFor="delivery-address1">
                              <div className="row mx-0">
                                <div className="col-md-6 col-12 mb-2">
                                  <div className="card">
                                    <div className="card-body d-sm-flex">
                                      <div>
                                        <i className="fas fa-home" />
                                      </div>
                                      <div className="col-sm px-sm-3 px-0">
                                        <span className="font-weight-medium">Delivery Address</span>
                                        <span className="name d-block">Shashank Mishra</span>
                                        <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-6 col-12 mb-2">
                                  <div className="card">
                                    <div className="card-body d-sm-flex">
                                      <div>
                                        <i className="fas fa-home" />
                                      </div>
                                      <div className="col-sm px-sm-3 px-0">
                                        <span className="font-weight-medium">Billing Address</span>
                                        <span className="name d-block">Shashank Mishra</span>
                                        <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </label>
                          </div>
                          <div className="custom-radio address-radio mb-3">
                            <input className="custom-radio-input" type="radio" name="delivery-address" id="delivery-address2" defaultValue="option1" hidden />
                            <label className="custom-radio-label" htmlFor="delivery-address2">
                              <div className="row mx-0">
                                <div className="col-md-6 col-12 mb-2">
                                  <div className="card">
                                    <div className="card-body d-sm-flex">
                                      <div>
                                        <i className="fas fa-home" />
                                      </div>
                                      <div className="col-sm px-sm-3 px-0">
                                        <span className="font-weight-medium">Delivery Address</span>
                                        <span className="name d-block">Shashank Mishra</span>
                                        <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-6 col-12 mb-2">
                                  <div className="card">
                                    <div className="card-body d-sm-flex">
                                      <div>
                                        <i className="fas fa-home" />
                                      </div>
                                      <div className="col-sm px-sm-3 px-0">
                                        <span className="font-weight-medium">Billing Address</span>
                                        <span className="name d-block">Shashank Mishra</span>
                                        <span className="address">House No. 888, Sector 55, Gurugram, Haryana-122006</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </label>
                          </div>
                          <button className="btn btn-primary px-sm-5 mb-3">Deliver Here</button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="card mb-3">
                  <div className="card-header bg-none d-flex justify-content-between w-100">
                    <div>
                      <span className="font-weight-medium">Payment</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="col-md-6 col-12 px-0">
                      <div className="card py-2 mb-3 billing-detail bg-white">
                        <div className="card-body">
                          <div className="d-flex justify-content-between py-2">
                            <div>Sub Total</div>
                            <div><span>₹</span><span>450</span></div>
                          </div>
                          <div className="d-flex justify-content-between py-2">
                            <div>Delivery Charges</div>
                            <div><span>₹</span><span>0</span></div>
                          </div>
                          <div className="d-flex justify-content-between py-2">
                            <div>Coupon</div>
                            <div><span>-₹</span><span>50</span></div>
                          </div>  
                        </div>
                        <div className="card-footer bg-none">
                          <div className="d-flex justify-content-between">
                            <div>Amount Payable</div>
                            <div><span>₹</span><span>400</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <form action>
                      <div className="row mx-0 mb-3">
                        <div className="custom-radio col-auto mt-2">
                          <input className="custom-radio-input" type="radio" name="paymentmode" id="paymentmode1" defaultValue="option1" defaultChecked hidden />
                          <label className="custom-radio-label" htmlFor="paymentmode1">
                            Credit / Debit Card
                          </label>
                        </div>
                        <div className="custom-radio col-auto mt-2">
                          <input className="custom-radio-input" type="radio" name="paymentmode" id="paymentmode2" defaultValue="option2" hidden />
                          <label className="custom-radio-label" htmlFor="paymentmode2">
                            Cash on Delivery
                          </label>
                        </div>
                      </div>
                      <button className="btn btn-primary px-sm-5 mb-3">Make Payment</button>
                    </form>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 py-3 d-none d-lg-block my-cart-box">
                <div className="card">
                  <div className="card-header bg-none font-weight-medium">My Cart</div>
                  <div className="card-body p-0">
                    <div className="product-card py-3">
                      <div className="d-flex justify-content-end align-items-center col-12">
                        <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                        <div className="product-small">Standard: 2hrs</div>
                      </div>
                      <div className="d-xl-flex">
                        <div className="producr-image-holder col-xl-5  pt-0 pb-3 px-2"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                        <div className="product-card-content p-xl-2 px-3 d-flex align-items-center">
                          <div>
                            <div className="mb-2">Green Tea</div>
                            <div className="text-gray small text-uppercase">1 KG</div>
                            <div className="product-price"><span>₹</span><span>450</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="product-card py-3">
                      <div className="d-flex justify-content-end align-items-center col-12">
                        <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                        <div className="product-small">Standard: 2hrs</div>
                      </div>
                      <div className="d-xl-flex">
                        <div className="producr-image-holder col-xl-5  pt-0 pb-3 px-2"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid w-100" /></div>
                        <div className="product-card-content p-xl-2 px-3 d-flex align-items-center">
                          <div>
                            <div className="mb-2">Aashirwad Atta</div>
                            <div className="text-gray small text-uppercase">10 KG</div>
                            <div className="product-price"><span>₹</span><span>450</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="product-card py-3">
                      <div className="d-flex justify-content-end align-items-center col-12">
                        <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                        <div className="product-small">Standard: 2hrs</div>
                      </div>
                      <div className="d-xl-flex">
                        <div className="producr-image-holder col-xl-5  pt-0 pb-3 px-2"><img src="assets/images/product/roasted-cashew.png" alt="" className="img-fluid w-100" /></div>
                        <div className="product-card-content p-xl-2 px-3 d-flex align-items-center">
                          <div>
                            <div className="mb-2">Roasted Cashew</div>
                            <div className="text-gray small text-uppercase">1 KG</div>
                            <div className="product-price"><span>₹</span><span>450</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer px-0 bg-none"><button className="btn text-warning btn-block"><i className="fas fa-heart mr-2" /><span>Move to Wishlist</span></button></div>
                </div>
              </div>
            </div>
          </div>
        </section>
       
    <AddMobileNumber/>

    <ChangeMobileNumber/>
   =<DeliveryAddressModal/>
   <BillingAddressModal/>
      </div>
        </Layout>
    )
}

export default Order;

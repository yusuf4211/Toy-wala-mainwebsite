import React from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'

// import '../style/scss/custom.scss'



const OrderHistory = () => {
    return (
        <div className="tab-pane fade h-100" id="order-history" role="tabpanel" aria-labelledby="order-history-tab">
        <div className="h-100 d-none">
          <div className="text-center h-100 d-flex justify-content-center align-items-center">
            <div className="card-body">
              <h5 className="mb-4">You have not ordered any product</h5>
              <a href="/" type="button" className="btn btn-primary my-3">Order Now</a>
            </div>
          </div>
        </div>
        <div className="w-100">
          <div className="row mx-0 border  history-card-holder">
            <div className="history-card col-12 px-0">
              <div className="card border-bottom border-top-0 border-left-0 border-right-0 g-none mx-auto">
                <div className="card-body ">
                  <div className="row justify-content-sm-between text-center">
                    <div className="col font-weight-medium">
                      Order Number
                    </div>
                    <div className="col font-weight-medium">
                      Date
                    </div>
                    <div className="col font-weight-medium">
                      Order Total
                    </div>
                    <div className="col font-weight-medium">
                      Status
                    </div>
                    <div className="col font-weight-medium">
                      Action
                    </div>
                    <div className="col font-weight-medium invisible">
                      REORDER
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="history-card col-12 px-0">
              <div className="card border-0 bg-none mx-auto">
                <div className="card-body">
                  <div className="row justify-content-sm-between text-center">
                    <div className="col">
                      000021233455
                    </div>
                    <div className="col">
                      22/09/2020
                    </div>
                    <div className="col">
                      Rs.900
                    </div>
                    <div className="col text-success">
                      Delieverd
                    </div>
                    <div className="col">
                      <div className="btn btn-group btn-drop p-0 ml-sm-3">
                            {/* eslint-disable-next-line */}
                        <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="collapse" href="#view-detail1" role="button" aria-expanded="false" aria-controls="view-detail1">
                          <span className="name">VIEW ITEMS</span>
                        </button>
                      </div>
                    </div>
                    <div className="col text-primary">
                      REORDER
                    </div>
                    <div className="col-12">
                      <div className="collapse pt-3" id="view-detail1">
                        <div className="card card-body border-0 bg-white p-0">
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail1-review1" aria-expanded="false" aria-controls="view-detail1-review1">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail1-review1">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail1-review2" aria-expanded="false" aria-controls="view-detail1-review2">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail1-review2">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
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
            </div>
            <div className="history-card col-12 px-0">
              <div className="card border-0 bg-none mx-auto">
                <div className="card-body">
                  <div className="row justify-content-sm-between text-center">
                    <div className="col">
                      000021233455
                    </div>
                    <div className="col">
                      22/09/2020
                    </div>
                    <div className="col">
                      Rs.900
                    </div>
                    <div className="col text-deep-orange">
                      Cancelled
                    </div>
                    <div className="col">
                      <div className="btn btn-group btn-drop p-0 ml-sm-3">
                            {/* eslint-disable-next-line */}
                        <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="collapse" href="#view-detail2" role="button" aria-expanded="false" aria-controls="view-detail2">
                          <span className="name">VIEW ITEMS</span>
                        </button>
                      </div>
                    </div>
                    <div className="col text-primary">
                      REORDER
                    </div>
                    <div className="col-12">
                      <div className="collapse pt-3" id="view-detail2">
                        <div className="card card-body border-0 bg-white p-0">
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail2-review1" aria-expanded="false" aria-controls="view-detail2-review1">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail2-review1">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail2-review2" aria-expanded="false" aria-controls="view-detail2-review2">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail2-review2">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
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
            </div>
            <div className="history-card col-12 px-0">
              <div className="card border-0 bg-none mx-auto">
                <div className="card-body">
                  <div className="row justify-content-sm-between text-center">
                    <div className="col">
                      000021233455
                    </div>
                    <div className="col">
                      22/09/2020
                    </div>
                    <div className="col">
                      Rs.900
                    </div>
                    <div className="col text-yellow">
                      In Process
                    </div>
                    <div className="col">
                      <div className="btn btn-group btn-drop p-0 ml-sm-3">
                            {/* eslint-disable-next-line */}
                        <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="collapse" href="#view-detail3" role="button" aria-expanded="false" aria-controls="view-detail3">
                          <span className="name">VIEW ITEMS</span>
                        </button>
                      </div>
                    </div>
                    <div className="col text-primary">
                      REORDER
                    </div>
                    <div className="col-12">
                      <div className="collapse pt-3" id="view-detail3">
                        <div className="card card-body border-0 bg-white p-0">
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail3-review1" aria-expanded="false" aria-controls="view-detail3-review1">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail3-review1">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail3-review2" aria-expanded="false" aria-controls="view-detail3-review2">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail3-review2">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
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
            </div>
            <div className="history-card col-12 px-0">
              <div className="card border-0 bg-none mx-auto">
                <div className="card-body">
                  <div className="row justify-content-sm-between text-center">
                    <div className="col">
                      000021233455
                    </div>
                    <div className="col">
                      22/09/2020
                    </div>
                    <div className="col">
                      Rs.900
                    </div>
                    <div className="col text-sky-blue">
                      Refunded
                    </div>
                    <div className="col">
                      <div className="btn btn-group btn-drop p-0 ml-sm-3">
                           {/* eslint-disable-next-line */}
                        <button type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="collapse" href="#view-detail4" role="button" aria-expanded="false" aria-controls="view-detail4">
                          <span className="name">VIEW ITEMS</span>
                        </button>
                      </div>
                    </div>
                    <div className="col text-primary">
                      REORDER
                    </div>
                    <div className="col-12">
                      <div className="collapse pt-3" id="view-detail4">
                        <div className="card card-body border-0 bg-white p-0">
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail4-review1" aria-expanded="false" aria-controls="view-detail4-review1">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail4-review1">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="row col-xl-11 px-0">
                            <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                              <div className="img-holder product-image d-flex"><img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /></div>
                            </div>
                            <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                              <div className="col-12 text-left px-0">
                                <p className="font-weight-medium mb-0">Green Tea</p>
                                <p className="text-gray">10 kG</p>
                              </div>
                            </div>
                            <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center">
                              <p className="font-weight-medium text-light-success">₹<span>450</span><span className="text-gray ml-1">x 1</span></p>
                            </div>
                            <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                              <div className="mb-4 pb-2">
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="fas fa-star mr-1 ml-0 my-1 text-yello " />
                                <i className="far fa-star mr-1 ml-0 my-1 " />
                              </div>
                            </div>
                            <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                              <button className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail4-review2" aria-expanded="false" aria-controls="view-detail4-review2">WRITE A REVIEW</button>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-12">
                              <div className="col">
                                <div className="collapse" id="view-detail4-review2">
                                  <form action>
                                    <textarea name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                    <div className="text-right col-12">
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                      <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                    </div>
                                  </form>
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
            </div>
          </div>
        </div>
      </div>
    )
}

export default OrderHistory;

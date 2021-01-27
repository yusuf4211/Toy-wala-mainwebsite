import React from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'

// import '../style/scss/custom.scss'



const Wallet = () => {
    return (
        <div className="tab-pane fade" id="my-wallet" role="tabpanel" aria-labelledby="my-wallet-tab">
        <div className="row">
          <div className="col-12 mb-4">
            <div className="card bg-none">
              <div className="card-header bg-none p-0">
                <div className="btn btn-block bg-none py-3 d-flex">
                  My Wallet
                </div>
              </div>
              <div className="card-body">
                <p className="mb-2">Current Balance</p>
                <h5 className="mb-2">₹<span>0</span></h5>
                <button type="button" className="btn btn-primary my-2 px-sm-5 px-4">Fund Wallet</button>
              </div>
            </div>
          </div>
          <div className="col-12 mb-4">
            <div className="card bg-none">
              <div className="card-header bg-none p-0">
                <div className="btn btn-block bg-none py-3 d-flex">
                  My Wallet
                </div>
              </div>
              <div className="card-body wallet-card pb-0">
                <form action>
                  <div className="row">
                    <div className="col-lg-auto col-sm-6 pr-sm-0 d-flex align-items-center">
                      <div className="input-group pt-1 mb-2">
                        <div className="input-group-prepend">
                          <span className="input-group-text bg-none">From</span>
                        </div>
                        <input type="text" className="form-control" placeholder="1/July/2020" />
                        <div className="input-group-append">
                          <span className="input-group-text bg-none">
                            <span className="sprite-icon icon-calendar-warning w-20p" />
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-auto col-sm-6 pl-sm-0 d-flex align-items-center">
                      <div className="input-group pt-1 mb-2">
                        <div className="input-group-prepend">
                          <span className="input-group-text bg-none">To</span>
                        </div>
                        <input type="text" className="form-control" placeholder="30/July/2020" />
                        <div className="input-group-append">
                          <span className="input-group-text bg-none">
                            <span className="sprite-icon icon-calendar-warning w-20p" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              <div className="card-body wallet-card d-none">
                <div className="text-center my-3">
                  <img src="assets/images/icons/empty-wallet.png" alt="" />
                  <p className="pt-4">No wallet activity available for the period!</p>
                </div>
              </div>
              <div className="card-body wallet-card px-0 pb-0 table-responsive ">
                <table className="table mb-0 text-center">
                  <thead>
                    <tr>
                      <th className="border-bottom-0">Date</th>
                      <th className="border-bottom-0">Starting Balance</th>
                      <th className="border-bottom-0">Credit / Debit</th>
                      <th className="border-bottom-0">Ending Balance</th>
                      <th className="border-bottom-0">Transaction ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>12/05/2020</td>
                      <td>₹<span>150</span></td>
                      <td><span className="text-success mr-1">+</span>₹<span>300</span></td>
                      <td>₹<span>450</span></td>
                      <td>ABC1238790</td>
                    </tr>
                    <tr>
                      <td>14/05/2020</td>
                      <td>₹<span>450</span></td>
                      <td><span className="text-danger mr-1">-</span>₹<span>300</span></td>
                      <td>₹<span>150</span></td>
                      <td>ABC1238790</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default Wallet;

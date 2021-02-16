import React from 'react';
import '../../style/css/custom.css';

import {logoutUser} from "../../actions/login"
import { useDispatch,useSelector } from 'react-redux';
import {ActiveAccount} from '../../actions/address'

const SideTab = () => {
  const dispatch = useDispatch();
  const { ACTIVEACCOUNT} = useSelector(state => state);

    return (
        <div className="col-xl-2 col-lg-3 py-3 mb-5 d-none d-lg-block">
        <div className="nav flex-column nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">
        
          <a onClick={()=> dispatch(ActiveAccount('myAccount'))} className={ACTIVEACCOUNT==="myAccount" ? "nav-link active" :"nav-link" } id="my-account-tab" data-toggle="pill" href="#my-account" role="tab" aria-controls="my-account" aria-selected="true">
            <i className="sprite-icon icon-user-gray w-20p mr-1" />
            <span className="text">My Account</span>
          </a>
          <a onClick={()=> dispatch(ActiveAccount('myAddress'))} className={ACTIVEACCOUNT==="myAddress" ? "nav-link active" :"nav-link" } id="my-address-tab" data-toggle="pill" href="#my-address" role="tab" aria-controls="my-address" aria-selected="false">
            <i className="sprite-icon icon-map-marker-gray w-20p mr-1" />
            <span className="text">My Addreses</span>
          </a>
          {/* <a className="nav-link" id="my-wallet-tab" data-toggle="pill" href="#my-wallet" role="tab" aria-controls="my-wallet" aria-selected="false">
            <i className="sprite-icon icon-my-wallet-gray w-20p mr-1" />
            <span className="text">My Wallet</span>
          </a> */}
          <a onClick={()=>  dispatch(ActiveAccount('myOrder'))} className={ACTIVEACCOUNT==="myOrder" ? "nav-link active" :"nav-link" } id="order-history-tab" data-toggle="pill" href="#order-history" role="tab" aria-controls="order-history" aria-selected="false">
            <i className="sprite-icon icon-order-history-gray w-20p mr-1" />
            <span className="text">Order History</span>
          </a>
          <a onClick={()=>{dispatch(logoutUser())
                window.location.reload()} } className="nav-link" id="logout-tab" data-toggle="pill" href="#logout" role="tab" aria-controls="logout" aria-selected="false">
            <i className="sprite-icon icon-logout-gray w-20p mr-1" />
            <span className="text">Logout</span>
          </a>
        </div>
      </div>




    )
}

export default SideTab;

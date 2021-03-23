import React, {useState,useEffect} from 'react';
// import shopList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'
import SideTab from '../components/others/SideTab'
// import '../style/scss/custom.scss'
import Account from './Account'
// import Wallet from './Wallet'
import OrderHistory from './OrderHistory'
import Address from './Address';
import axios from '../Api/axios-auth'
// import Account from './Account'
import AddMobileNumber from '../components/others/AddMobileNumber'
import ChangeMobileNumber from '../components/others/ChangeMobileNumber'
import DeliveryAddressModal from '../components/others/DeliveryAddressModal'
import BillingAddressModal from '../components/others/BillingAddressModal';
// import loadjs from 'loadjs';

import { useDispatch,useSelector } from 'react-redux';
import { loadaddress, loadprofile } from "../actions/address"
import {Link} from 'react-router-dom';

const MyAccount = () => {
  const dispatch = useDispatch();
  const { ACTIVEACCOUNT} = useSelector(state => state);

  const[orders,setorders]=useState([])
  useEffect(()=>{
    dispatch(loadaddress())
  dispatch(loadprofile())
    const loadOrders=()=>{

      let obj = {count:0,
      limit:1000,
    "sortBy":{
      "createdOn":-1
    }}
      
        axios.post('/order/load-orders', obj).then(response => {
          let res = JSON.parse(response.data)
  
          if (res.success === true) {
            setorders(res.data.orders.reverse())
          
             
  
          }
          else {
          
          }
  
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
    }
    loadOrders()
  },[dispatch, ACTIVEACCOUNT])


  const load=()=>{
    let obj = {count:0,
    limit:1000,
    "sortBy":{
      "createdOn":-1
    }
      
  
  }
    
      axios.post('/order/load-orders', obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {
          setorders(res.data.orders.reverse())
        
           
        }
        else {
        
        }
    }).catch((error) => {
        console.log(error);
    }).then(() => {
        console.log("-----always executes");
    })
  }







    return (
        <Layout>
            <div className="py-3 bg-white">
        <div className="container">
          <div className="row">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb pl-sm-0 h5 main-heading custom-breadcrumb">
               
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active" aria-current="page">
                  {ACTIVEACCOUNT==="myAccount"?("My Account"
                  ):null}
                    {ACTIVEACCOUNT==="myOrder"?("My Orders"
                  ):null}
                    {ACTIVEACCOUNT==="myAddress"?("My Address"
                  ):null}
                </li>
               
               
               
                {/* <li className="breadcrumb-item"><Link hreto="/">Home</Link></li>
                <li className="breadcrumb-item active" aria-current="page">My Account</li> */}
              </ol>
            </nav>
          </div>
        </div>
      </div>
         <section className="pt-4 px-sm-5 px-3">
         <div className="container-fluid my-account p-4">
          <div className="row">
           <SideTab/>
            <div className="col-xl-10 col-lg-9 py-3 pl-lg-5">
              <div className="tab-content h-100" id="v-pills-tabContent">
              <Account order={orders[0]} load={load}/>
              <Address />
               {/* <Wallet /> */}
               <OrderHistory orders={orders} load={load} />
                <div className="tab-pane fade" id="logout" role="tabpanel" aria-labelledby="logout-tab">...</div>
              </div>
            </div>
          </div>
        </div>
      </section>
     <AddMobileNumber/>

   <ChangeMobileNumber/>

   <DeliveryAddressModal/>

   <BillingAddressModal/>
        </Layout>
    )
}

export default MyAccount;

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
import loadjs from 'loadjs';


const MyAccount = () => {
  console.log("my account-----")

  useEffect(() => {
    loadjs('/assets/js/jquery.min.js', function() {
        loadjs('/assets/plugins/slick/slick.min.js', function(){
        loadjs('/assets/js/custom.min.js', function() {})
   })
   })
  })
  

  const[orders,setorders]=useState([])
  useEffect(()=>{
    const loadOrders=()=>{

      let obj = {}
      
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
  },[])
    return (
        <Layout>
            <div className="py-3 bg-white">
        <div className="container">
          <div className="row">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb pl-sm-0 h5 main-heading custom-breadcrumb">
                <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                <li className="breadcrumb-item active" aria-current="page">My Account</li>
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
              <Account />
              <Address />
               {/* <Wallet /> */}
               <OrderHistory orders={orders} />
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

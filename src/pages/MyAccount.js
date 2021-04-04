import React, {useState,useEffect} from 'react';
// import shopList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutTwo';
import '../style/css/custom.css'
import SideTab from '../components/others/SideTab'
// import '../style/scss/custom.scss'
import Account from './Account'
import '../style/css/pagination.scss';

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
import Pagination from "react-js-pagination";

import { useDispatch,useSelector } from 'react-redux';
import { loadaddress, loadprofile } from "../actions/address"
import {Link} from 'react-router-dom';

const MyAccount = () => {
  const dispatch = useDispatch();
  const { ACTIVEACCOUNT} = useSelector(state => state);
  const [activePage, setActivePage] = useState(1);
  const[total,settotal]=useState(0)
  const handlePageChange = (pageNumber) => {
    setActivePage(pageNumber)
    let count1
    if (pageNumber === 1) {
      count1 = 0;
    } else {
      count1 = (pageNumber - 1) * 10;
    }
    let obj = {count:count1,
      limit:10,
    "sortBy":{
      "createdOn":-1
    }}
      
        axios.post('/order/load-orders', obj).then(response => {
          let res = JSON.parse(response.data)
  
          if (res.success === true) {
            setorders1(res.data.orders)
            settotal(res.data.total)
             
  
          }
          else {
          
          }
  
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
    // window.scrollTo(0,0)
  }
  const[orders,setorders]=useState([])
  const[orders1,setorders1]=useState([])
  const load1=()=>{

    let obj = {count:0,
    limit:10,
    "sortBy":{
      "type":"createdOn",
      "order":-1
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
  useEffect(()=>{
    dispatch(loadaddress())
  dispatch(loadprofile())
 
    const loadOrders=()=>{

      let obj = {count:0,
        limit:10,
  "sortBy":{
      "type":"createdOn",
      "order":-1
    }}
      
        axios.post('/order/load-orders', obj).then(response => {
          let res = JSON.parse(response.data)
  
          if (res.success === true) {
            loadOrders1()

            setorders(res.data.orders)
          
             
  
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
    const loadOrders1=()=>{

      let obj = {count:0,
      limit:10,
      "sortBy":{
        "type":"createdOn",
        "order":-1
      }}
      
        axios.post('/order/load-orders', obj).then(response => {
          let res = JSON.parse(response.data)
  
          if (res.success === true) {
            setorders1(res.data.orders)
            settotal(res.data.total)
             
  
          }
          else {
          
          }
  
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
    }
  },[dispatch, ACTIVEACCOUNT])


  const load=()=>{
    let count1
    if (activePage === 1) {
      count1 = 0;
    } else {
      count1 = (activePage - 1) * 10;
    }
    let obj = {count:count1,
    limit:10,
    "sortBy":{
      "createdOn":-1
    }
      
  
  }
    
      axios.post('/order/load-orders', obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {
          setorders1(res.data.orders)
          settotal(res.data.total)
           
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
              <Account order={orders[0]!==undefined?orders[0]:undefined} load1={load1}/>
              <Address />
               {/* <Wallet /> */}
               <OrderHistory orders={orders1} load={load} />
               <div className="row justify-content-center mx-0">
              <div 
                  className="pro-pagination-style active text-center mt-100"
                  style={{ display:   ACTIVEACCOUNT==="myOrder"?"flex":"none",marginTop:"-1em" }}
                >
                  {" "}
                  <Pagination
                    activePage={activePage}
                    itemsCountPerPage={10}
                    totalItemsCount={total}
                    pageRangeDisplayed={5}
                    disabledClass={true}
                    hideDisabled={true}
                    onChange={handlePageChange}
                    hideFirstLastPages={true}

                    pageContainerClass="mb-0 mt-0"
                    pagePrevText="«"
                    pageNextText="»"
                  //   onChange={}
                  />
                </div>
              
              </div>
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

import React,{useState} from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'
import {  useSelector } from "react-redux";

// import '../style/scss/custom.scss'
import OrderItems from './OrderItems'
import { Redirect,Link} from 'react-router-dom';
import { useDispatch } from "react-redux";
import { reorder } from '../actions/cart';


const OrderHistory = ({orders,load}) => {
  const {ACTIVEACCOUNT} = useSelector(state => state);
  const [redirect, setRedirect] = useState(false);
  const dispatch=useDispatch()

     const[i,seti]=useState(null)
  const showDate = (data) => {
    var d = new Date(data);
    var date = d.getDate();
    var months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "June",
      "July",
      "Aug",
      "Sept",
      "Oct",
      "Nov",
      "Dec",
    ];
    var month = d.getMonth(); // Since getMonth() returns month from 0-11 not 1-12
    var year = d.getFullYear();
    var dateStr = date + " " + months[month] + " " + year;
    // var res =
    return dateStr;
  };
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/reorder`}/>
  }
    return (
        <div
        className={ACTIVEACCOUNT==="myOrder" ? "tab-pane fade h-100 show active" : "tab-pane fade h-100"}
         id="order-history" role="tabpanel" aria-labelledby="order-history-tab">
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
         {orders&&orders.length>0?(     <div className="history-card col-12 px-0">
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
            </div>):null}
       
            {orders && orders.length > 0
                              ? orders.map((value, index) => {
                                return (
                                  <div className="history-card col-12 px-0">
                                  <div className="card border-0 bg-none mx-auto">
                                    <div className="card-body">
                                      <div className="row justify-content-sm-between text-center">
                                        <div className="col">
                                          {value.orderId}
                                        </div>
                                        <div className="col">
                                         {showDate(value.createdOn)}
                                        </div>
                                     
                                        <div className="col">
                                          {/* Rs.{value.total} */}
                                           Rs.{value.products[0].quantity*value.products[0].price}
                                        </div>

                                        <div className="col">
                                        {value.products[0].isCancelled ?(
                                          <span className="status-cancelled">
                                           Cancelled
                                          </span>
                                          )
                                          :(<>
                                            {value.products[0].isCancelled ? (
                                              <span className="status-delivered">
                                            Delieverd
                                          </span>
                                            ):(
                                              <>
                                            {value.products[0].isCancelled ? (
                                              <span className="status-shipped">
                                            In Progress
                                          </span>
                                            ):(
                                              <span className="status-shipped">
                                              In Progress
                                          </span>
                                            )
                                              
                                              }
                                         </> 
                                            )
                                              
                                              }
                                         </> )
                                          
                                        }
                                         
                                         
                                        </div>

                                     
                                        <div className="col">
                                          <div className="btn btn-group btn-drop p-0 ml-sm-3">
                                                {/* eslint-disable-next-line */}
                                            <button onClick={()=>{
                                              if(i===index)
                                              {
                                                seti(null)
                                              }
                                              else
                                              {
                                                seti(index)
                                              }
                                            }} type="button" className="btn p-0 btn-sm text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="collapse" href="#view-detail1" role="button" aria-expanded="false" aria-controls="view-detail1">
                                              <span className="name">VIEW ITEMS</span>
                                            </button>
                                          </div>
                                        </div>
                                        <div onClick={()=>{dispatch(reorder(value.orderId))
                                        setRedirect(true)}} style={{cursor:"pointer"}} className="col reorder">
                                          REORDER
                                        </div>
                                    {i===index?( <OrderItems load={load} items={value.products}/>):null}   
                                   {//orderitems}
                              }
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                )
                              })
                              : (    <div>
                                 <div className="card-body">
                  <p className="text-gray">You have not placed any order yet. <Link to="/toyshopall" className="text-warning">Start Shopping!</Link></p>
                </div>

                                </div>    )}
      
         
      
          
          </div>
        </div>
      </div>
    )
}

export default OrderHistory;

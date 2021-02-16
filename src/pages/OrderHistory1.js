import React,{useState} from 'react';
// import shopList from '../wrapper/shop/ShopList';

import '../style/css/custom.css'

// import '../style/scss/custom.scss'
import OrderItems from './OrderItems'


const OrderHistory = ({orders}) => {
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

    return (
        <div
        className={localStorage.getItem("ActiveAccount")==="myOrder" ? "tab-pane fade h-100 show active" : "tab-pane fade h-100"}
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
            <div className="history-card col-12 px-0">
              <div className="card border-bottom border-top-0 border-left-0 border-right-0 g-none mx-auto">
                <div className="card-body ">
                  <div className="row justify-content-sm-between text-center">
                    <div className="col font-weight-medium">
                      Order Id
                    </div>
                    <div className="col font-weight-medium">
                      Date
                    </div>
                    <div className="col font-weight-medium">
                      Order Total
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
                                         {showDate(value.products[0].addedOn)}
                                        </div>
                                        <div className="col">
                                          Rs.{value.total}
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
                                            }} type="button" className="btn p-0 btn-sm btn-link text-warning bg-none border-0 dropdown-toggle mb-0" data-toggle="collapse" href="#view-detail1" role="button" aria-expanded="false" aria-controls="view-detail1">
                                              <span className="name">VIEW ITEMS</span>
                                            </button>
                                          </div>
                                        </div>
                                        <div className="col text-primary">
                                          REORDER
                                        </div>
                                    {i===index?( <OrderItems items={value.products}/>):null}   
                                   {//orderitems}
                              }
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                )
                              })
                              : (    <div>
                                  <img src="/assets/images/no-product.jpg" alt="" className="img-fluid" />
                                </div>    )}
      
          </div>
        </div>
      </div>
    )
}

export default OrderHistory;

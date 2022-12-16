import React, {useEffect, useState} from 'react';
import Layout from '../../layout/LayoutOne';
import {Link} from 'react-router-dom';
import axios from '../../Api/axios-auth'
import ReactHtmlParser from 'react-html-parser';
const DeliveryInfo = () => {
  const[cms,setcms]=useState(null)

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadcms=()=>{

      let obj = {
        "pageId":"1myEm2d7wDQYjz7M"
      }
      
        axios.post('/page/get-page-by-id', obj).then(response => {
          let res = JSON.parse(response.data)
  
          if (res.success === true) {
            setcms(res.page.contentHtml)
          
             
  
          }
          else {
          
          }
  
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
    }
    loadcms()
  }, []);


    return (
        <Layout>
       <div className="container-fluid px-md-5">
 
    <main class="page-wrapper">
      <div class="py-3 bg-white">
        <div class="container-fluid px-md-3">
          <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
              <li class="breadcrumb-item"><Link to="/">Home</Link></li>
                <li class="breadcrumb-item active" aria-current="page">Return/Refund And Cancellation Policy</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section class="pt-4 px-lg-0 px-md-0 px-3 cms-page">
        <div class="container-fluid pb-4 px-md-0 pl-sm-3">
          <div class="row">
            <div class="col-auto">
              <h5>Return/Refund And Cancellation Policy</h5>
             
            </div>
            {/* <div class="col-auto ml-auto">
              <div class="img-holder">
                <img src="assets/images/cms/terms-and-conditions.png" alt="iamge"/>
              </div>
            </div> */}
          </div>
        </div>  
        <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify return-policy">
       {cms===null?(   <div class="row">
            <div class="col-12 pb-2">

            <p>You can cancel any orders before the product has been shipped. You can cancel your orders by sending an email along with your Order Id through Contact us Form. We will notify you once your order has been cancelled</p>
            </div>
            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3 text-uppercase">FREE STANDARD SHIPPING</p>

              <p>
              All orders will be shipped out via Blue Dart, India Post, DHL, FedEx or UPS. Products are expected to be delivered within 1-2 weeks, once it leaves the Warehouse. All orders would be trackable. 
              <br/>
              All orders will be shipped out in 24 Hrs. Free Shipping on all Orders. 
              </p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3 text-uppercase">EASY RETURNS / EXCHANGES</p>

              <p>Upon receiving your order, if you find any defect or damage in the product, you have 7 calendar days from delivery date to return the items. We will not accept any return made once this period has expired.<br/><br/>
              Before proceeding a return note that:<br/><br/>
              The product must be brand new & in an unworn condition. it shall be unused and returned with all brand tags and original packaging<br/><br/>
              The product must be returned in the same condition as it was sent. <br/><br/>
              Please contact us through Contact us form present in the footer menu so that we can provide you with a return merchandise authorization (RMA) code. You need to ship the item back to us.<br/><br/>
              All returns must be sent to our warehouse within 14 calendar days from delivery date.<br/><br/>
              In the case of  exchange, will ship back the new item/s with no extra cost for the customer.<br/><br/>
              In case of refund, the customer is required to ship back the product to us. <br/><br/>
              If the item/s is being returned due to a manufacturing defect, We will have to inspect the item/s and determine if that is the case before processing any refund or ship a replacement item/s.
              </p>
            </div>

            </div> ):(
         <>
         {ReactHtmlParser(cms)}
         </>
       )}
          </div>
        {/* </div>  */}
      </section>

    </main>



        </div>
           
        </Layout>
    )
}

export default DeliveryInfo

import React, {useEffect, useState} from 'react';
import Layout from '../../layout/LayoutOne';
import axios from '../../Api/axios-auth'
import ReactHtmlParser from 'react-html-parser';

import {Link} from 'react-router-dom';
const FAQuestion = () => {
  const[cms,setcms]=useState(null)

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadcms=()=>{

      let obj = {
        "pageId":"oeiodRPNvvXFLq7h"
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
                <li class="breadcrumb-item active" aria-current="page">FAQ's</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section class="pt-4 px-lg-0 px-md-0 px-3 cms-page">
        <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify">
          <div class="row">
            <div class="col-auto">
              <h5>FAQ's</h5>
              <p class="font-weight-bold my-2 text-uppercase">Frequently Asked</p>
            </div>
            {/* <div class="col-auto ml-auto">
              <div class="img-holder">
                <img src="assets/images/cms/terms-and-conditions.png" alt="iamge"/>
              </div>
            </div> */}
          </div>
        </div>  
        <div class="container-fluid pb-4 px-md-0 pl-sm-3">
          {cms===null?(     <div class="row">
            <div class="col-12 pb-2">
                <p class="font-weight-bold my-3">Question: What is your return/exchange policy?</p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
            </div>

            <div class="col-12 pb-2">
                <p class="font-weight-bold my-3">Question:  What are the shipping options? </p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
           
            </div>
           

        </div> 
):( ReactHtmlParser(cms))}
     


          </div>
      </section>

    </main>



        </div>
           
        </Layout>
    )
}

export default FAQuestion

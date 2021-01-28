import React, {useState, useEffect} from 'react';
import Layout from '../layout/LayoutOne';
import Accordion from 'react-bootstrap/Accordion'
import Card from 'react-bootstrap/Card';

const ContactForm = () => {
   
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

    return (
        <Layout>
        <div className="container">
 
    <main class="page-wrapper">
      <div class="py-3 bg-white">
        <div class="container">
          <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
                <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Contact Us</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section class="pt-4 px-lg-5 px-md-4 px-3">
        <div class="container-fluid pb-4 px-md-0 pl-sm-3">
          <div class="row">
            <div class="col-auto">
           
              <h5>{localStorage.getItem("contactTitle")}</h5>
              <p class="font-weight-bold my-2">Please fill these field to submit your request.</p>
            </div>
            <div class="col-auto ml-auto">
              <div class="img-holder">
                <img src="assets/images/cms/undraw_contact_us_15o2 1.png" alt="iamge"/>
              </div>
            </div>
          </div>
        </div>  
<hr/>
        <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify">
          <div class="row">
          
            <div class="col-12 pb-2">



                <form className="contact-form">
                <div class="form-group">
                    <label for="name">Your Name<span>*</span></label>
                    <input type="text" class="form-control custom-form" id="name" placeholder="Enter Your Name"/>
                </div>

                 <div class="form-group">
                    <label for="email">Your E-Mail Address<span>*</span></label>
                    <input type="email" class="form-control custom-form" id="email" placeholder="Enter Your E-Mail Address"/>
                </div>

                 <div class="form-group">
                    <label for="phone">Your Mobile Number<span>*</span></label>
                    <input type="number" class="form-control custom-form" id="phone" placeholder="Enter Your Mobile Number"/>
                </div>

                <div class="form-group">
                    <label for="contacttext">Your Enquiry<span>*</span></label>
                    <textarea class="form-control input-area" id="contacttext" placeholder="Enter Your Enquiry" rows="4"></textarea>
                </div>

                <aside class="text-right">
                   <button type="submit" class="btn btn-primary contact-button text-right">Submit</button>
                </aside>
                
                </form> 
               



            </div> 


            </div> 
          </div>
      </section>


    </main>


    

        </div>

        <div className="bg-primary newsletter">
        <div className="container">

        <div className="row">
          <div className="col-md-6 col-12">

          <div className="row">
            <div className="col-md-2 col-2">
            <img src="assets/images/icons/Vector(7).png" alt="iamge"/>
            </div>
            <div className="col-md-10 col-10">
        <h1>NEWSLETTER</h1>
        <p>Signup Our newsletter And get latest updates!</p>
            </div>
          </div>

          </div>

          <div className="col-md-6 col-12">
              <div class="buttonAdjust">
                  <input type="text" class="form-control news-custom-form" placeholder="Your Mail Address"/>
                  <button className="btn btn-primary ml-2">Subscribe</button>
             
              </div>
          </div>


        </div>

        
        </div>
      </div>
           
        </Layout>
    )
}

export default ContactForm

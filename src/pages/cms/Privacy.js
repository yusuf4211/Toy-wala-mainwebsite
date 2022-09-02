import React, {useEffect, useState} from 'react';
import Layout from '../../layout/LayoutOne';
import {Link} from 'react-router-dom';
import axios from '../../Api/axios-auth'
import ReactHtmlParser from 'react-html-parser';
const Privacy = () => {
  const[cms,setcms]=useState(null)

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadcms=()=>{

      let obj = {
        "pageId":"ATRWoUYSPo04PszO"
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
                <li class="breadcrumb-item active" aria-current="page">Privacy Policy</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section class="pt-4 px-lg-0 px-md-0 px-3 cms-page">
        <div class="container-fluid pb-4 px-md-0 pl-sm-3">
          <div class="row">
            <div class="col-auto">
              <h5>Privacy Policy</h5>
              <p class="font-weight-bold my-2 text-uppercase">Privacy Policy</p>
            </div>
            {/* <div class="col-auto ml-auto">
              <div class="img-holder">
                <img src="assets/images/cms/terms-and-conditions.png" alt="iamge"/>
              </div>
            </div> */}
          </div>
        </div>  
        <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify">
       {cms===null?(   <div class="row">
            <div class="col-12 pb-2">

              <p>Right to privacy is of paramount importance to us and is a matter of prime concern. All information pertaining to you or your account is strictly treated as confidential. We value the importance of your personal details and ensure that it is not leaked once it is shared with us. We are here to foster a long-term relation with you!</p>
            </div>
            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">What personal information do we collect from the people that visit our website?</p>

              <p>When ordering or registering on our site, as appropriate, you may be asked to enter your name, email address, phone number or other details to help you with your experience.</p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">When do we collect information?</p>

              <p>We collect information from you when you register on our site, place an order, subscribe to our newsletter or enter information on our website.</p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">How do we use your information?</p>

              <p>We collect information from you when you register on our site, place an order, subscribe to our newsletter or enter information on our website.<br/></p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">How do we use your information?</p>
              <p>
              We may use the information we collect from you when you register, make a purchase, sign up for our newsletter, surf the website, or use certain other website features in the following ways:<br/>
              - To personalize user`s experience and to allow us to deliver the type of content and product offerings in which you are most interested.<br/>
              - To allow us to better service you in responding to your customer service requests.<br/>
              - To quickly process your transactions.<br/>
              - To send periodic emails regarding your order or other products and services.<br/>
                </p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">Information Voluntarily Provided</p>
              <p>
              There are times when you may provide information to us voluntarily. This occurs when you provide your feedback to us through e-mails, return forms, letters or telephone calls. We use this information to respond to your query and to keep track of customer feedback. As a client, you need not worry of your personal information being shared with anyone else since the privacy and security of your personal information is taken care of.
              </p>
           </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">Accuracy & Protection of Personal Information</p>
              <p>Toyvala.com relies on our customers to notify us of any changes in personal information so if you identify or locate any error in your personal information or desire to make a change to that information, please contact us and we will promptly check and update our records. If in any case inaccurate information come to our attention, we will investigate and correct the information and, if necessary, advise you of the change. All information stored in our computer system is protected from unauthorized access and information that is stored in document form is kept in secure locations to prevent access by unauthorized persons.</p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">Do we use `cookies`?</p>
              <p>We do not use cookies for tracking purposes. Though we may monitor the behavior of the visitors to our site, to analyse our performance. It is in no way going to hinder your movement.</p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">Third Party Disclosure</p>
              <p> We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information.</p>
              </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3 ">Third party links</p>
              <p>
              Occasionally, at our discretion, we may include or offer third party products or services on our website. These third party sites have separate and independent privacy policies. We therefore have no responsibility or liability for the content and activities of these linked sites. Nonetheless, we seek to protect the integrity of our site and welcome any feedback about these sites.
              </p>
            </div>

            <div class="col-12 pb-2">
              <p class="font-weight-bold my-3">Security</p>
              <p>
              To protect your personal information, we take reasonable precautions and follow industry best practices to make sure it is not inappropriately lost, misused, accessed, disclosed, altered or destroyed.
              </p><br/>
              <p>If you provide us with your credit card information, the information is encrypted using secure socket layer technology (SSL) and stored with a AES-256 encryption. Although no method of transmission over the Internet or electronic storage is 100% secure, we follow all PCI-DSS requirements and implement additional generally accepted industry standards.</p>
              </div>


            </div> ):(<>
            {ReactHtmlParser(cms)}
            </>)}
          </div>
        {/* </div>  */}
      </section>

    </main>



        </div>
           
        </Layout>
    )
}

export default Privacy

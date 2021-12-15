import React, {useEffect, useState} from 'react';
import Layout from '../../layout/LayoutOne';
import {Link} from 'react-router-dom';
import axios from '../../Api/axios-auth'
import ReactHtmlParser from 'react-html-parser';

const AboutUs = () => {
  const[cms,setcms]=useState(null)
  useEffect(() => {
    window.scrollTo(0, 0);
    const loadcms=()=>{

      let obj = {
        "pageId":"BW318m96o0MNS15X"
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
        <div class="container-fluid px-md-4">
          <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
                <li class="breadcrumb-item"><Link to="/">Home</Link></li>
                <li class="breadcrumb-item active" aria-current="page">About Us</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section class="pt-4 px-lg-0 px-md-0 px-3 cms-page">
        <div class="container-fluid pb-4 px-md-0 pl-sm-3">
          <div class="row">
            <div class="col-auto align-self-center">
              <h5>About Us</h5>
              {/* <p class="font-weight-bold my-2 text-uppercase">V1.1..0</p> */}
            </div>
            {/* <div class="col-auto ml-auto">
              <div class="img-holder">
                <img src="assets/images/cms/undraw_Goals_re_lu76 1.png" alt="iamge"/>
              </div>
            </div> */}
          </div>
        </div>  
        <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify cms-page">
          {cms===null?(    <div class="row">
            <div class="col-12 pb-2">
                <p>Every parent is concerned about finding the right toys according to their child’s curiosity, interest and skill development. We take care of your entire requirement and give you an exact and perfect overview of individual choice of toys. Toyvala helps children with concentration, coordination and imagination with fun and interesting for them.</p><br/>

                <p>At Toyvala, we try to make toy selection an easy and pleasant for customers. You can choose toys easily with  filters like category, brand name and age. We have all popular and well-known education toys, games, family games, musical toys for girls and boys at their actual price.</p><br/>

                <p>Toyvala Innovations, an online shopping portal, is an exclusive and the ultimate destination for a wide spectrum of toys. With a deep desire to touch every heart and reach each home in India, we have currently committed all our resources to cater to Indian market.</p><br/>

                <p>Toyvala brings boundless fun with a wide spectrum of toys for every kid and for everyone who’s a kid at heart. The brand was initially launched as an online storefront where toys from all over the world were curated and made available to Indian buyers. This huge selection of  a huge variety of products included toys from the finest various global toy brand</p><br/>

                <p>After the immense success of this portal, we realized that we had abundant market data on what Indian toy shoppers want. Upon diligent analysis of this information, we reached a stage where we were ready to bring our own toy products to the Indian market. Sticking to our roots of diversity in the products available to shoppers, we are building product lines in such a way that there's a toy for everyone out there, whether you’re looking for recreation, education or a combination of both.</p><br/>

                <p>At Toyvala, our focus is on product quality, durability and safety. All our toys undergo stringent quality checks to ensure that they are absolutely safe for kids to play with. In our pretend play sets, for instance, we've paid utmost attention to the little things and the products are designed with smooth, rounded edges to eliminate the possibility of children hurting themselves by accident. In our range of wooden puzzles, we have gone much further. Our products are currently available on popular Indian marketplaces like Flipkart ,Amazon India ,Paytm and Clubfactory as well. In fact, some of our products already feature in the best-sellers on Flipkart and Amazon, in their respective categories.</p><br/>

                <p>The story of Toyvala would be incomplete without a little background about the parent firm, Ganpati Traders, which was formed in 2011 and gradually went on to become one of India’s most well-known indoor toys brand across India. In fact,Toyvala continues to be one of the best performing sellers in the Toys and Games category on Flipkart and as well as on Amazon India too.

                </p>
              </div>
           

            </div> ):(          <>{ReactHtmlParser(cms)}
            </>
)}
      
          </div>
      </section>

    </main>



        </div>
           
        </Layout>
    )
}

export default AboutUs

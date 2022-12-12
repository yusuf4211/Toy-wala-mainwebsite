import React from "react";
import "../../style/css/custom.css";
import { Link } from "react-router-dom";
import { LaptopWindowsTwoTone } from "@material-ui/icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faYoutube,faInstagram} from '@fortawesome/free-brands-svg-icons'
import {Container} from "react-bootstrap"  


const Footer = (props) => {
  return (
    <footer className="pt-0">
      <section className="pb-0 ">
        <div className="container-fluid ">
          <div className="row px-md-5">
            <div className="col-lg-9 px -0">
            {/* <div className="row  d-flex justify-content-evenly social-iocns">
               <div className="col-auto py-1">
                 
                 <a href="https://www.facebook.com/toyvala11" target="_blank" className="social-iocn" >

                  <FontAwesomeIcon icon = {faFacebook} size = {38} style = {{fontSize: "35px",background : "",color:"#4267B2"}}   />
                 
                 </a>
                </div>

                <div className="col-auto py-1">
                                 
                 <a href="https://instagram.com/toyvala11?r=nametag" target="_blank" className="social-iocn" >
                
                  <FontAwesomeIcon icon = {faInstagram} style = {{fontSize: "35px",color:"#C13584"}}   />
                 </a>
                </div>

                <div className="col-auto py-1">
                 
                 <a href="https://www.youtube.com/channel/UCmB7mq9quqn_aBo-J9CT-oA" target="_blank" className="social-iocn">

                  <FontAwesomeIcon icon = {faYoutube} size = {38} style = {{fontSize: "35px",color:"red"}}   target="_blank"/>
                 </a>
                </div>
            
              
           
              </div> */}
              <div className="row">
                <div className="col-md-4 col-6 my-3 justify-content-md-cente d-flex">
                  <div className="nav flex-column">
                    <h6 className="mb-3">Information</h6>
                    <li>
                    <Link
                      to="/about"
                      className="nav-link pl-0 py-1 footer-link d-inline"
                    >
                      About Us
                    </Link>
                    </li>
                    <Link
                      to="/return-policy"
                      className="nav-link pl-0 py-1 footer-link d-inline"
                    >
                      Refund and Cancellation Policy 
                    </Link>
                    <li>
                    <Link
                      to="/privacy"
                      className="nav-link pl-0 py-1 footer-link d-inline"
                    >
                      Privacy Policy
                    </Link>
                    <li>
                    </li>
                    <Link
                      to="/term-and-condition"
                      className="nav-link pl-0 py-1 footer-link d-inline"
                    >
                      Terms &amp; Conditions
                    </Link>
                    </li>
                  </div>
                </div>
                {/*col*/}
                <div className="col-md-4 col-6 my-3 pl-md-5">
                  <div className="nav flex-column pl-md-4">
                    <h6 className="mb-3">Useful Link</h6>
                    <li>
                    <Link to="/" className="nav-link pl-0 py-1 footer-link d-inline">
                      Affiliate
                    </Link>
                    </li>
                    {/* <Link to="/" className="nav-link pl-0 py-1 footer-link">
                      Subscribe To Newsletter
                    </Link> */}
                   <li>
                   <Link
                      to="/delivery-info"
                      className="nav-link pl-0 py-1 footer-link d-inline"
                    >
                      Delivery Information
                    </Link>
                   </li>
                  </div>
                </div>
                <div className="col-md-4 pl-md-5 col-6 my-3 d-md-block d-none">
                  <div className="nav flex-column pl-md-4">
                    <h6 className="mb-3">Need Help?</h6>
                    <li>
                    <Link to="/faq" className="nav-link pl-0 py-1 footer-link d-inline">
                      FAQs
                    </Link>
                    </li>
                    <li>
                    <Link
                      to="/contact-form"
                      className="nav-link pl-0 py-1 footer-link d-inline"
                    >
                      Contact Us
                    </Link>
                    </li>
                    <li>
                    <a href="https://www.google.com/maps/place/Toyvala/@28.6217433,77.0366753,17z/data=!3m1!4b1!4m5!3m4!1s0x390d05d787ed1a4b:0x4fe1bb00ba40854d!8m2!3d28.6217386!4d77.0392502" className="nav-link pl-0 py-1 footer-link d-inline" target="_blank">
                      Site Map
                    </a>
                    </li>
                  </div>
                </div>
                {/*col*/}
              </div>
            </div>
            {/*col*/}
            <div className="col-md-3 col-6 my-3 d-md-none d-block">
              <div className="nav flex-column">
                <h6 className="mb-3">Need Help?</h6>
                <li>
                <Link to="/faq" className="nav-link pl-0 py-1 footer-link d-inline">
                  FAQs
                </Link>
                </li>
                <li>
                <Link
                  to="/contact-us"
                  className="nav-link pl-0 py-1 footer-link d-inline" 
                >
                  Contact Us
                </Link>
                </li>
                <li>
                <Link to="/" className="nav-link pl-0 py-1 footer-link d-inline">
                  Site Map
                </Link>
                </li>
              </div>
            </div>
          
            {/* <div className="col-md-3  col-6 my-3 d-flex justify-content-md-end pr-0">
               <div className="col-auto py-1">
                 
                 <a href="https://www.facebook.com/toyvala11" target="_blank" className="social-iocn" >

                  <FontAwesomeIcon icon = {faFacebook} size = {38} style = {{fontSize: "35px",background : "",color:"#4267B2"}}   />
                 
                 </a>
                </div>

                <div className="col-auto py-1">
                                 
                 <a href="https://instagram.com/toyvala11?r=nametag" target="_blank" className="social-iocn" >
                
                  <FontAwesomeIcon icon = {faInstagram} style = {{fontSize: "35px",color:"#C13584"}}   />
                 </a>
                </div>

                <div className="col-auto py-1">
                 
                 <a href="https://www.youtube.com/channel/UCmB7mq9quqn_aBo-J9CT-oA" target="_blank" className="social-iocn">

                  <FontAwesomeIcon icon = {faYoutube} size = {38} style = {{fontSize: "35px",color:"red"}}   target="_blank"/>
                 </a>
                </div>
            
              
           
              </div> */}
            <div className="col-md-3  col-6 my-3 d-flex justify-content-md-end pr-0">
              <div className="nav flex-column">
                <h6 className="mb-2">Follow Us</h6>
                <div className="social-icons bg-socials d-sm-flex d-block">
                  <div className="d-inline-block d-sm-flex mx-2">
                    {/* <Link
                      to="/"
                      className="d-flex justicy-content-center align-items-center custom-social-icon twitter"
                    >
                      <i className="fab fa-twitter" />
                    </Link> */}
                    <a href="https://www.facebook.com/toyvala11" target="_blank"
            
                      className="d-flex justicy-content-center align-items-center custom-social-icon facebook"
                    >
                      <i className="fab fa-facebook-f" />
                    </a>
                  </div>
                  <div className="d-inline-block d-sm-flex mx-2">
                    < a href="https://instagram.com/toyvala11?r=nametag" target="_blank"
                      
                      className="d-flex justicy-content-center align-items-center custom-social-icon instagram"
                    >
                      <i className="fab fa-instagram" />
                    </a>
                    </div>

                    <div className="d-inline-block d-sm-flex mx-2">
                    <a href="https://www.youtube.com/channel/UCmB7mq9quqn_aBo-J9CT-oA" target="_blank"
                      
                      className="d-flex justicy-content-center align-items-center custom-social-icon youtube"
                    >
                      <i className="fab fa-youtube" />
                    </a>
                  </div>
                </div>
                <div className="row align-items-center mt-3">
                  <div className="col-auto col-lg-7">
                    <div>
                      <a
                        href="https://play.google.com/store/apps/details?id=com.toyvala"
                        className="btn px-0"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src="/assets/images/play.png"
                          className="img-fluid"
                          alt=""
                        />
                      </a>
                    </div>
                    <div>
                      <a
                        href="https://apps.apple.com/in/app/toyvala/id1586684497"
                        className="btn px-0"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src="/assets/images/app.png"
                          className="img-fluid"
                          alt=""
                        />
                      </a>
                    </div>
                  </div>
                  <div className="col-auto col-lg-5">
                    {/* eslint-disable-next-line */}
                    <a href="" className="btn px-0">
                      <img
                        src="/assets/images/bar.png"
                        className="img-fluid"
                        alt=""
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/*col*/}
          </div>
          {/*row*/}
        </div>
        <div className="copyright">
          <div className="border-top container-fluid d-flex justify-content-end px-md-5">
            <div className="row py-md-4 py-3 align-items-center pr-md-5">
              <div className="px-3 py-1 col-sm-auto col-12 text-sm-left text-center">
                © 2020 All rights reserved{" "}
              </div>
              <span className="d-none d-sm-block">|</span>
              <div className="px-3 py-1 col-sm-auto col-12 text-sm-left text-center">
                Developed & maintained by Escale Solutions{" "}
              </div>
            </div>
            {/*row*/}
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;

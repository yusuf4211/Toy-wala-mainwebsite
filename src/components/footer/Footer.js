import React from 'react';
import '../../style/css/custom.css';

const Footer = (props) => {



    return (
       
      <footer className="pt-0">
      <section className="pb-0">
        <div className="container pb-lg-5 pb-4">
          <div className="row"> 
            <div className="col-md-3 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column">
                <h6 className="mb-3">About Us</h6>
                <a className="nav-link pl-0 py-1" href="about.html">About Us</a> 
                <a className="nav-link pl-0 py-1" href="#saaaaa">New User</a> 
                <a className="nav-link pl-0 py-1" href="faq.html">FAQ's</a> 
              </div>
            </div>{/*col*/}
            <div className="col-md-3 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column">
                <h6 className="mb-3">Useful Links</h6>
                <a className="nav-link pl-0 py-1" href="about.html">Return Policy</a> 
                <a className="nav-link pl-0 py-1" href="#assssssss">Support Policy</a> 
                <a className="nav-link pl-0 py-1" href="faq.html">Terms &amp; Conditions</a> 
              </div>
            </div>{/*col*/}
            <div className="col-md-2 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column">
                <h6 className="mb-3">Need Help?</h6>
                <a className="nav-link pl-0 py-1" href="about.html">FAQs</a> 
                <a className="nav-link pl-0 py-1" href="#assssss">Feedback</a> 
                <a className="nav-link pl-0 py-1" href="faq.html">Contact Us</a> 
                <a className="nav-link pl-0 py-1" href="faq.html">Careers</a> 
              </div>
            </div>{/*col*/}
            <div className="col-md-4 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column col-max-xs-12">
                <h6 className="mb-3">Follow Us</h6>
                <div className="social-icons bg-socials d-sm-flex d-block">
                  <div className="d-inline-block d-sm-flex">
                    <a href="#z" className="d-flex justicy-content-center align-items-center custom-social-icon twitter">
                      <i className="fab fa-twitter" />
                    </a>
                    <a href="#z" className="d-flex justicy-content-center align-items-center custom-social-icon facebook">
                      <i className="fab fa-facebook-f" />
                    </a>
                  </div>
                  <div className="d-inline-block d-sm-flex">
                    <a href="#z" className="d-flex justicy-content-center align-items-center custom-social-icon instagram">
                      <i className="fab fa-instagram" />
                    </a>
                    <a href="#z" className="d-flex justicy-content-center align-items-center custom-social-icon youtube">
                      <i className="fab fa-youtube" />
                    </a>
                  </div>
                </div>
              </div>
            </div>{/*col*/} 
          </div>{/*row*/}
        </div>
        <div className="copyright">
          <div className="container">
            <div className="row py-md-4 py-3 align-items-center d-">
              <div className="px-3 py-1 col-sm-auto col-12 text-sm-left text-center">© 2020 All rights reserved </div>
              <span className="d-none d-sm-block">|</span>  
              <div className="px-3 py-1 col-sm-auto col-12 text-sm-left text-center">Developed & maintained by Escale Solutions </div>
            </div>{/*row*/}
          </div>
        </div>
      </section>
    </footer>
    )
}

export default Footer;

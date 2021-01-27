import React from 'react';
import '../../style/css/custom.css';
import {Link} from 'react-router-dom';

const Footer = (props) => {



    return (
       
      <footer className="pt-0">
      <section className="pb-0">
        <div className="container pb-lg-5 pb-4">
          <div className="row"> 
            <div className="col-md-3 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column">
                <h6 className="mb-3">About Us</h6>
                <Link to="/" className="nav-link pl-0 py-1">About Us</Link> 
                <Link to="/" className="nav-link pl-0 py-1">New User</Link> 
                <Link to="/" className="nav-link pl-0 py-1">FAQ's</Link> 
              </div>
            </div>{/*col*/}
            <div className="col-md-3 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column">
                <h6 className="mb-3">Useful Links</h6>
                <Link to="/" className="nav-link pl-0 py-1">Return Policy</Link> 
                <Link to="/" className="nav-link pl-0 py-1">Support Policy</Link> 
                <Link to="/" className="nav-link pl-0 py-1" >Terms &amp; Conditions</Link> 
              </div>
            </div>{/*col*/}
            <div className="col-md-2 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column">
                <h6 className="mb-3">Need Help?</h6>
                <Link to="/" className="nav-link pl-0 py-1">FAQs</Link> 
                <Link to="/" className="nav-link pl-0 py-1">Feedback</Link> 
                <Link to="/" className="nav-link pl-0 py-1">Contact Us</Link> 
                <Link to="/" className="nav-link pl-0 py-1">Careers</Link> 
              </div>
            </div>{/*col*/}
            <div className="col-md-4 col-6 my-3 justify-content-md-center d-flex">
              <div className="nav flex-column col-max-xs-12">
                <h6 className="mb-3">Follow Us</h6>
                <div className="social-icons bg-socials d-sm-flex d-block">
                  <div className="d-inline-block d-sm-flex">
                    <Link to="/" className="d-flex justicy-content-center align-items-center custom-social-icon twitter">
                      <i className="fab fa-twitter" />
                    </Link>
                    <Link to="/" className="d-flex justicy-content-center align-items-center custom-social-icon facebook">
                      <i className="fab fa-facebook-f" />
                    </Link>
                  </div>
                  <div className="d-inline-block d-sm-flex">
                    <Link to="/" className="d-flex justicy-content-center align-items-center custom-social-icon instagram">
                      <i className="fab fa-instagram" />
                    </Link>
                    <Link to="/" className="d-flex justicy-content-center align-items-center custom-social-icon youtube">
                      <i className="fab fa-youtube" />
                    </Link>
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

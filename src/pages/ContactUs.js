import React, {useState, useEffect} from 'react';
import Layout from '../layout/LayoutOne';
import Accordion from 'react-bootstrap/Accordion'
import Card from 'react-bootstrap/Card';
import {Link} from 'react-router-dom';

const ContactUs = () => {
    const [open, setOpen]=useState(false);
    const [open1, setOpen1]=useState(false);
    const [open2, setOpen2]=useState(false);
    const [open3, setOpen3]=useState(false);

    const openFun =()=>{
        setOpen(!open);
        setOpen1(false);
        setOpen2(false);
        setOpen3(false);
    }

    const open1Fun =()=>{
        setOpen(false);
        setOpen1(!open1);
        setOpen2(false);
        setOpen3(false);
    }
    const open2Fun =()=>{
        setOpen(false);
        setOpen1(false);
        setOpen2(!open2);
        setOpen3(false);
    }
    const open3Fun =()=>{
        setOpen(false);
        setOpen1(false);
        setOpen2(false);
        setOpen3(!open3);
    }

    useEffect(() => {
      window.scrollTo(0, 0);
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
                <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Contact Us</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section class="pt-4">
        <div class="container-fluid pb-4 px-md-0 pl-sm-3">
          <div class="row">
            <div class="col-auto">
              <h5>Help Center</h5>
              <p class="font-weight-bold my-2">Please get in touch and we will be happy to help you</p>
            </div>
            {/* <div class="col-auto ml-auto">
              <div class="img-holder">
                <img src="assets/images/cms/undraw_contact_us_15o2 1.png" alt="iamge"/>
              </div>
            </div> */}
          </div>
        </div>  
<hr/>
        <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify">
          <div class="row">
          
            <div class="col-12 pb-2">
                <p class="font-weight-bold my-3">More Queries related to your experience</p>
                    
                    
                <Accordion className="mt-5">
                    <Card style={{border:0, backgroundColor:'#ffffff'}}>
                        <Accordion.Toggle onClick={openFun} as={Card.Header} style={{border:0, backgroundColor:'#F4EFEF',cursor:'pointer'}} eventKey="0">
                        <p>
                        <b>Payment/Refund</b>
                        <span className="float-right" style={{cursor:'pointer'}}>
                        {!open ?
                        <img src="assets/images/icons/Vector(6).png" alt=""/>
                        :
                        <img src="assets/images/icons/Vector (1).png" alt=""/>
                        }
                        </span>
                        </p>
                        </Accordion.Toggle>
                        <Accordion.Collapse eventKey="0">
                        <Card.Body> 
                        <Link to="/contact-form">
                        <p onClick={()=>localStorage.setItem('contactTitle', 'Payment/Refund')}>Payment/Refund</p>
                        </Link>
                        </Card.Body>
                        </Accordion.Collapse>
                    </Card>
                    <br/>
                    <Card  style={{border:0, backgroundColor:'#ffffff'}}>
                        <Accordion.Toggle onClick={open1Fun} as={Card.Header} style={{border:0, backgroundColor:'#F4EFEF',cursor:'pointer'}}  eventKey="1">
                        
                        <p>
                        <b>Offers, Discounts, Coupons</b>
                        <span className="float-right" style={{cursor:'pointer'}}>
                        {!open1 ?
                        <img src="assets/images/icons/Vector(6).png" alt=""/>
                        :
                        <img src="assets/images/icons/Vector (1).png" alt=""/>
                        }
                        </span>
                        </p>
                        </Accordion.Toggle>
                        <Accordion.Collapse eventKey="1">
                        <Card.Body>
                        <Link to="/contact-form">
                        <p onClick={()=>localStorage.setItem('contactTitle', 'Offers, Discounts, Coupons')}>
                          Offers, Discounts, Coupons
                        </p>
                        </Link>
                        </Card.Body>
                        </Accordion.Collapse>
                    </Card>
                    <br/>
                    <Card  style={{border:0, backgroundColor:'#ffffff'}}>
                        <Accordion.Toggle onClick={open2Fun} as={Card.Header} style={{border:0, backgroundColor:'#F4EFEF',cursor:'pointer'}}  eventKey="2">
                        
                        <p>
                        <b>Manage Your Account</b>
                        <span className="float-right" style={{cursor:'pointer'}}>
                        {!open2 ?
                        <img src="assets/images/icons/Vector(6).png" alt=""/>
                        :
                        <img src="assets/images/icons/Vector (1).png" alt=""/>
                        }
                        </span>
                        </p>
                        </Accordion.Toggle>
                        <Accordion.Collapse eventKey="2">
                        <Card.Body>
                        <Link to="/contact-form">
                        <p onClick={()=>localStorage.setItem('contactTitle', 'Manage Your Account')}>
                          Manage Your Account
                        </p>
                        </Link>
                        </Card.Body>
                        </Accordion.Collapse>
                    </Card>
                    <br/>
                    <Card  style={{border:0, backgroundColor:'#ffffff'}}>
                        <Accordion.Toggle onClick={open3Fun} as={Card.Header} style={{border:0, backgroundColor:'#F4EFEF',cursor:'pointer'}}  eventKey="3">
                        
                        <p>
                        <b>Other</b>
                        <span className="float-right" style={{cursor:'pointer'}}>
                        {!open3 ?
                        <img src="assets/images/icons/Vector(6).png" alt=""/>
                        :
                        <img src="assets/images/icons/Vector (1).png" alt=""/>
                        }
                        </span>
                        </p>
                        </Accordion.Toggle>
                        <Accordion.Collapse eventKey="3">
                        <Card.Body>
                        <Link to="/contact-form">
                        <p onClick={()=>localStorage.setItem('contactTitle', 'Other')}>
                          Other
                        </p>
                        </Link>
                        </Card.Body>
                        </Accordion.Collapse>
                    </Card>


                </Accordion>

            </div> 

          
            </div> 
            <div >
                      <td className=" px-2 pt-5" colspan="2">
                        <b style={{ fontSize: 20 }}>Contact us</b> <br />
                        <br/>
                        <b >Contact Number</b> <br />

                        <p>011-45047237</p>
                       <p> <b>Business Name: <br/></b> Toyvala (Ganpati Traders)</p>
                        <p><b>Address: <br /></b> B-66, Peepal Wala Road, Mohan Garden, Uttam Nagar, New Delhi-110059 </p>
                        <b>Email: <h6 style={{ color: '#062A5A' }}> <a href='https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&source=mailto&to=toyvala@gmail.com' target='_blank' rel='noopener noreferrer'><u>toyvala@gmail.com</u></a></h6></b>
                      </td>
                    </div>
          </div>
      </section>

    </main>



        </div>
           
        </Layout>
    )
}

export default ContactUs

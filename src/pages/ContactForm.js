import React, { useEffect, useRef, useState } from "react";
import Layout from "../layout/LayoutOne";
import axios from "../Api/axios-auth";
import { Modal } from "react-bootstrap";

const ContactForm = () => {
  const [contact, setcontact] = useState({
    name: "",
    email: "",
    mobile: "",
    enquiry: "",
  });

  const handleChange1 = (name) => (event) => {
    event.preventDefault();
    if (name === "") {
      if (event.target.value.length <= 10) {
        setcontact({ ...contact, error: false, [name]: event.target.value });
      }
    } else setcontact({ ...contact, error: false, [name]: event.target.value });
  };
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const inputRef = useRef(null);

  const validateName = (event) => {
    if (event.target.value.length < 3) {
      inputRef.current.setCustomValidity("Name must be at least 3 characters");
    } else {
      inputRef.current.setCustomValidity("");
    }
  };

  const handleSubmit1 = (event) => {
    event.preventDefault();
    let obj = {
      html: `
    <h3 style=>Name: ${name}</h3><br/>
    <h3 style=>Email: ${email}</h3><br/>
    <h3 style=>Mobile Number: ${mobile}</h3><br/>
    <h3 style=>Enquiry For: ${enquiry}</h3><br/>

    <h4 style=>Cheers!</h4>
    <h4 style=>Toyvala Team</h4>
    `,
    };
    axios
      .post("/contact/contact", obj)
      .then((Response) => {
        let res = JSON.parse(Response.data);
        console.log("rjha", res);
        if (res.success === true) {
          setModalIsOpen(true);
          // alert("Thank You!")
        } else {
          // setError1(res.message)
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const verify = /^[6]\d{9}$/;

  const { name, email, mobile, enquiry } = contact;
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
                    <li class="breadcrumb-item">
                      <a href="/">Home</a>
                    </li>
                    <li class="breadcrumb-item active" aria-current="page">
                      Contact Us
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
          <Modal show={modalIsOpen} centered>
            <Modal.Body className="p-0">
              <div className="modal-content custom-modal-content">
                <div className="modal-body custom-modal-body pt-0">
                  <div className="text-center mt-4">
                    <p className="brand-color h6-max-xxs font-weight-bold">
                      Thank You For Contacting Us!
                    </p>
                    <h6 className="h6-max-xxs font-weight-medium">
                      Your Info has been recorded!
                    </h6>
                    {/* <h6 className="h6-max-xxs font-weight-medium">Please Login again.</h6> */}
                  </div>
                </div>
                <div className="col-sm-8 mx-auto mb-4">
                  <button
                    onClick={() => {
                      setcontact({
                        name: "",
                        email: "",
                        mobile: "",
                        enquiry: "",
                      });
                      setModalIsOpen(false);
                    }}
                    className="btn btn-primary btn-block mb-4"
                  >
                    Ok
                  </button>
                </div>
              </div>
            </Modal.Body>
          </Modal>

          <section class="pt-4 px-lg-5 px-md-4 px-3">
            <div class="container-fluid pb-4 px-md-0 pl-sm-3">
              <div class="row">
                <div class="col-auto">
                  {/* <h5>{localStorage.getItem("contactTitle")}</h5> */}
                  <p class="font-weight-bold my-2">
                    Please fill these field to submit your request.
                  </p>
                </div>
                <div class="col-auto ml-auto">
                  <div class="img-holder">
                    <img
                      src="assets/images/cms/undraw_contact_us_15o2 1.png"
                      alt="iamge"
                    />
                  </div>
                </div>
              </div>
            </div>
            <hr />
            <div class="container-fluid pb-4 px-md-0 pl-sm-3  text-justify">
              <div class="row">
                <div class="col-12 pb-2">
                  <form onSubmit={handleSubmit1} className="contact-form">
                    <div class="form-group">
                      <label for="name">
                        Your Name<span>*</span>
                      </label>
                      <input
                        title="Please enter on alphabets only. "
                        pattern="^[A-Za-z -]+$"
                        // oninvalid="setCustomValidity('Please enter on alphabets only. ')"
                        ref={inputRef}
                        onBlur={validateName}
                        // value={name.trim()}
                        onChange={handleChange1("name")}
                        required={true}
                        type="text"
                        class="form-control custom-form"
                        id="name"
                        placeholder="Enter Your Name"
                      />
                    </div>

                    <div class="form-group">
                      <label for="email">
                        Your E-Mail Address<span>*</span>
                      </label>
                      <input
                        value={email}
                        onChange={handleChange1("email")}
                        required={true}
                        type="text"
                        pattern="^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$"
                        title="Please Enter Valid Email"
                        class="form-control custom-form"
                        id="email"
                        placeholder="Enter Your E-Mail Address"
                      />
                    </div>

                    <div class="form-group">
                      <label for="phone">
                        Your Mobile Number<span>*</span>
                      </label>
                      <input
                        value={mobile}
                        onChange={handleChange1("mobile")}
                        name="phoneNumber"
                        id="phoneNumber"
                        title="Please use a 10 digit telephone number with no dashes or dots"
                        // pattern="/[6]\d{9}/"
                        // onKeyDown={(e) =>
                        //   !/[0-9]/.test(e.key) && e.preventDefault()
                        // }
                        onKeyDown={(e) => {
                          if (
                            e.target.value.length === 0 &&
                            !/[6-9]/.test(e.key)
                          ) {
                            e.preventDefault();
                          }
                        }}
                        maxLength={10}
                        minLength={10}
                        required={true}
                        type="tel"
                        className="form-control custom-form"
                        placeholder="Mobile Number"
                      />

                      {/* <input required={true} type="tel" name="phoneNumber" id="phoneNumber" title="Please use a 10 digit telephone number with no dashes or dots" pattern="[0-9]{10}"  maxLength={10} minLength={10} class="form-control custom-form"  placeholder="Enter Your Mobile Number"/> */}
                    </div>

                    <div class="form-group">
                      <label for="contacttext">
                        Your Enquiry<span>*</span>
                      </label>
                      <textarea
                        value={enquiry}
                        onChange={handleChange1("enquiry")}
                        type="text"
                        required={true}
                        class="form-control input-area"
                        id="contacttext"
                        placeholder="Enter Your Enquiry"
                        rows="4"
                      ></textarea>
                    </div>

                    <aside class="text-right">
                      <button
                        type="submit"
                        class="btn btn-primary contact-button text-right"
                      >
                        Submit
                      </button>
                    </aside>
                  </form>
                </div>

                <div>
                  <td className=" px-2 pt-5" colspan="2">
                    <b style={{ fontSize: 20 }}>Contact us</b> <br />
                    <br />
                    <b>Contact Number</b> <br />
                    <p>011-45047237</p>
                    <p>
                      {" "}
                      <b>
                        Business Name: <br />
                      </b>{" "}
                      Toyvala (Ganpati Traders)
                    </p>
                    <p>
                      <b>
                        Address: <br />
                      </b>{" "}
                      B-66, Peepal Wala Road, Mohan Garden, Uttam Nagar, New
                      Delhi-110059{" "}
                    </p>
                    <b>
                      Email:{" "}
                      <h6 style={{ color: "#062A5A" }}>
                        {" "}
                        <a
                          href="https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&source=mailto&to=toyvala@gmail.com"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <u>toyvala@gmail.com</u>
                        </a>
                      </h6>
                    </b>
                  </td>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <div className="bg-primary newsletter d-none">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-12">
              <div className="row">
                <div className="col-md-2 col-2">
                  <img src="assets/images/icons/Vector(7).png" alt="iamge" />
                </div>
                <div className="col-md-10 col-10">
                  <h1>NEWSLETTER</h1>
                  <p>Signup Our newsletter And get latest updates!</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-12">
              <div class="buttonAdjust">
                <input
                  type="text"
                  class="form-control news-custom-form"
                  placeholder="Your Mail Address"
                />
                <button className="btn btn-primary ml-2">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactForm;

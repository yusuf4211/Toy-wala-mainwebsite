import React, {useState} from 'react';
import Layout from '../layout/LayoutOne';
import axios from '../Api/axios-auth';
import Modal from 'react-bootstrap/Modal'
import { Redirect } from "react-router-dom";

const EmailVerify = () => {

    const [redirect, setRedirect] = useState(false);
    const [isOpenModal, setIsOpenModal]=useState(false);

    const getQueryVariable = (variable) => {
        var query = window.location.search.substring(1);
        var vars = query.split("&");
        for (var i = 0; i < vars.length; i++) {
          var pair = vars[i].split("=");
          if (pair[0] === variable) { return pair[1]; }
        }
        return (false);
      }

    
    
      const onSubmit = () => {

          if(getQueryVariable('email') !==""){

              let obj = {
            "userEmail": getQueryVariable('email'),
            "token": getQueryVariable('token')
          }
        
          axios.post('/commonroutes/activate-email', obj).then(response => {
            let res = JSON.parse(response.data)
            if (res.success === true) {
                setIsOpenModal(true);
            }
            else {

            }
    
          }).catch((error) => {
            console.log(error);
          }).then(() => {
            console.log("-----always executes");
          })


          }  
      }


      const closeModal = () => {
        setRedirect(true);
      }


    return (
        <Layout>
            <div className="container">
                <main class="page-wrapper">
                
                <div className="row my-5">
                    <div className="col-md-5 col-12 m-auto card">
    
                            <div className="text-center mt-4">
                            
                            <h6 className="h6-max-xxs font-weight-medium">{getQueryVariable('email')}</h6>
                            </div>
                      
                            <div className="col-sm-8 mx-auto pt-4">
                                <button onClick={onSubmit}  className="btn btn-primary btn-block mb-4">Click to Verify Email</button>
                            </div>      
                    </div>
                    </div>
                </main>
            </div>

 <Modal
        show={isOpenModal}
        centered
      >
        <Modal.Body className="p-0">
        
        <div className="modal-content custom-modal-content">
          {/* <div className="modal-header border-bottom-0">
            <button type="button" onClick={handleClose} className="close" data-dismiss="modal" aria-label="Close">
              <span className="text-warning ti-close" />
            </button>

          </div> */}
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center my-4">
              <p className="text-success h6-max-xxs font-weight-bold">
                  Email has been Activated successfully!
                </p>
              <h5 className="h6-max-xxs font-weight-medium">Thank you!</h5>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
             <button onClick={closeModal} className="btn btn-primary btn-block mb-4">Ok</button>
          </div>
        </div>
        </Modal.Body>
       
      </Modal>

      {redirect ? <Redirect to="/" /> : null}

        </Layout>
    )
}

export default EmailVerify

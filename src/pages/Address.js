import React from "react";
// import shopList from '../wrapper/shop/ShopList';

import "../style/css/custom.css";
import { useDispatch } from "react-redux";

// import '../style/scss/custom.scss'
import { useSelector } from "react-redux";
import { removeaddress, loadaddressbyid } from "../actions/address";
import { useToasts } from "react-toast-notifications";
import { confirmAlert } from "react-confirm-alert";

const Address = () => {
  const dispatch = useDispatch();
  const { addToast } = useToasts();

  const { LOADADDRESS, ACTIVEACCOUNT } = useSelector((state) => state);
  console.log("rjssssss", LOADADDRESS);
  const adres = useSelector((state) => state);
  console.log(adres, "adddress");

  return (
    <div
      className={
        ACTIVEACCOUNT === "myAddress"
          ? "tab-pane fade h-100 show active"
          : "tab-pane fade h-100"
      }
      id="my-address"
      role="tabpanel"
      aria-labelledby="my-address-tab"
    >
      {LOADADDRESS && LOADADDRESS?.length === 0 ? (
        <div className="h-100 ">
          <div className="text-center h-100 d-flex justify-content-center align-items-center">
            <div className="card-body">
              <h5 className="mb-4">You have not added your address</h5>
              <button
                type="button"
                className="btn btn-primary my-3"
                data-target="#add-delivery-address-modal"
                data-toggle="modal"
                data-dismiss="modal"
                aria-expanded="false"
                aria-controls="add-delivery-address-modal-title"
              >
                Add new Addres
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="row">
        <div className="col-12">
          <div className={LOADADDRESS?.length > 0 ? "card bg-none" : ""}>
            {LOADADDRESS && LOADADDRESS?.length > 0 ? (
              <div className="card-header bg-none p-0">
                <button
                  className="btn btn-block bg-none py-3 d-flex"
                  data-target="#add-delivery-address-modal"
                  data-toggle="modal"
                  data-dismiss="modal"
                  aria-expanded="false"
                  aria-controls="add-delivery-address-modal-title"
                >
                  <span className="add-icon-btn d-flex align-items-center justify-content-center rounded-circle border border-warning">
                    <i className="ti-plus" />
                  </span>
                  <span className="ml-3 text-warning">Add New Address</span>
                </button>
              </div>
            ) : null}
            {LOADADDRESS && LOADADDRESS?.length > 0 ? (
              LOADADDRESS.map((value, index) => {
                return (
                  <div className="card-body">
                    <div className="address-box">
                      <div className="address-card mb-2">
                        <div className="row">
                          <div className="col-auto col">
                            <i className="fas fa-home" />
                          </div>
                          <div className="address-card-edit order-md-3 col-sm-3 col-auto order-sm-3 ml-sm-0 ml-auto">
                            <button className="d-none"></button>

                            <button
                              onClick={() =>
                                dispatch(
                                  loadaddressbyid(value.addressId, addToast)
                                )
                              }
                              id="btn-go-to-billing-adress"
                              data-target="#add-billing-address-modal"
                              data-toggle="modal"
                              data-dismiss="modal"
                              aria-expanded="false"
                              aria-controls="add-billing-address-modal-title"
                              className="btn px-sm-3 p-1"
                            >
                              <i className="fas fa-edit brand-color" />
                            </button>
                            <button
                              onClick={() => {
                                confirmAlert({
                                  // title: 'Change Status',
                                  message:
                                    "Are you sure you want to delete this address ?",
                                  buttons: [
                                    {
                                      label: "Yes",
                                      onClick: () => {
                                        dispatch(
                                          removeaddress(
                                            value.addressId,
                                            addToast
                                          )
                                        );
                                      },
                                    },
                                    {
                                      label: "No",
                                      onClick: () => console.log("Hello"),
                                    },
                                  ],
                                });
                              }}
                              className="btn px-sm-3 p-1"
                            >
                              <i className="fas fa-trash-alt del-icon" />
                            </button>
                          </div>
                          <div className="address-card-content col-sm col-12 px-sm-0">
                            <p className="font-weight-medium">
                              Address{" "}
                              <span className="font-weight-normal">
                                ({value.type})
                              </span>
                            </p>
                            <div className="mb-3">
                              <div className="name">
                                {value.firstName} {value.lastName}
                              </div>
                              <div>
                                {value.area}, {value.state}, {value.city}
                                <br></br>Landmark : {value.landmark}
                                <br></br>Pincode: {value.pincode},India
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;

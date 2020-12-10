import React from 'react';


import '../../style/css/custom.css';

const AdditionalInformation = () => {

    return (
      <div className="container">
      <div className="row section pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Product Details</h6>
          <p>Known for their numerous health benefits, Millets have been a part of the Indian food culture for thousands of years. Millets can be used to prepare a range of mouth-watering dishes.</p>
          <p>
            At Aashirvaad, we value the goodness that comes from tradition. Aashirvaad brings to you Superfoods to make your family Super Fit. Aashirvaad Nature's Superfoods have been expertly sourced, carefully processed and hygienically packed to ensure you the best of nutrition and taste. All these Superfoods come loaded with nutritional benefits - Rich in Dietary Fibre, Source of Protein, Naturally Gluten Free. Further, each Superfood offers additional nutritional benefits specific to the flour!</p>
        </div>
      </div>
      <div className="row section pb-0 pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Ingredients</h6>
          <p>Jowar Flour, Flaked Rice Flour, Starch, Ragi Flour, Dehydrated Potato, Milk Solids, Thickener (INS 415), Psyllium Husk Powder, Emulsifier (INS 471) and Iodised Salt.
          </p>
        </div>
      </div>
      <div className="row section pb-0 pb-0 px-3 px-sm-0">
        <div className="product-detail-card col-12 px-0">
          <h6 className="mb-2">Product Information</h6>
        </div>
        <div className="col-12 px-0">
          <div className="row">
            <div className="col-md-6">
              <div className="card border-0">
                <ul className="list-group list-group-flush border-0 w-100">
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3">Brand</div>
                    <div className="col-6 py-3">Aashirwaad</div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3">Manufacturer</div>
                    <div className="col-6 py-3">ITC</div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3">Manufacturer Email</div>
                    <div className="col-6 py-3">aashirwaad.itc@abc.com</div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3">Manufacturer Address</div>
                    <div className="col-6 py-3">Mumbai, Maharashtra</div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0">
                <ul className="list-group list-group-flush border-0 w-100">
                  <li className="list-group-item d-flex p-0 border-top-max-md">
                    <div className="bg-lighter-gray col-6 py-1">Manufacturer
                      Contact Number</div>
                    <div className="col-6 py-3">+91 999999000</div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3">Country of Origin</div>
                    <div className="col-6 py-3">India</div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3">Food Type</div>
                    <div className="col-6 py-3">
                      <img src="assets/images/icons/green-dot.png" alt="" />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )
}

export default AdditionalInformation

import React from 'react';


import '../../style/css/custom.css';

const AdditionalInformation = () => {

    return (
     
      <div className="container">
        <div className="row section pb-0 px-3 px-sm-0">
          <div className="product-detail-card">
            <h6>Product Details</h6>
            <p>Bowling Set for kids .The ball has easy-insert finger holes that fit little fingers comfortably. This bowling set provides hours of fun and entertainment for children.</p>
          </div>
        </div>
        <div className="row pb-0 pb-0 px-3 px-sm-0 pt-3">
          <div className="px-0">
            <div className="product-detail-card">
              <h6 className="mb-2">Specification</h6>
              <ul className="list-group w-100">
                <li className="list-group-item">
                  <span className="text-gray">Brand</span>
                  <span>Disney</span>
                </li>
                <li className="list-group-item">
                  <span className="text-gray">Model Number</span>
                  <span>Mickey Bowling</span>
                </li><li className="list-group-item">
                  <span className="text-gray">Type</span>
                  <span>Bowling</span>
                </li>
                <li className="list-group-item">
                  <span className="text-gray">Color</span>
                  <span>Multicolor</span>
                </li>
                <li className="list-group-item">
                  <span className="text-gray">Minimum Age</span>
                  <span>4 years</span>
                </li>
                <li className="list-group-item">
                  <span className="text-gray">Suitable For</span>
                  <span>Indoor, Outdoor</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
}

export default AdditionalInformation

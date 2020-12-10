import React from 'react';
import '../../style/css/custom.css';

const Sidebar = () => {
    return (
        <div className="col-xxxl-2 col-xl-2">
        <aside className="collapse sidebar" id="sidebar">
          <div className="sidebar-content">
            <button className="close" type="button" data-toggle="collapse" data-target="#sidebar" aria-expanded="false" aria-controls="sidebar">
              <i className="fas fa-times" />
            </button>
            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">Grocery</p>
              <div className="card">
                <ul className="list-group list-group-primary list-group-flush">
                  <li className="list-group-item active">Pulses</li>
                  <li className="list-group-item">Rice</li>
                  <li className="list-group-item">Flour</li>
                  <li className="list-group-item">Oils</li>
                  <li className="list-group-item">Dry Fruits</li>
                  <li className="list-group-item">Spices</li>
                  <li className="list-group-item">Salt &amp; Sugar</li>
                </ul>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">Brands</p>
              <div className="card">
                <ul className="list-group list-group-primary list-group-flush">
                  <li className="list-group-item">Aashirwaad</li>
                  <li className="list-group-item">Dabur</li>
                  <li className="list-group-item">Nestle</li>
                  <li className="list-group-item">Oils</li>
                  <li className="list-group-item">Organic</li>
                </ul>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Price range</p>
              <div className="price-range-slider">
                <div className="price-range-slider-inputs">
                  <input id="price-range-slider" type="text" /><br />
                </div>
                <div className="d-flex justify-content-around">
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-2">₹<span id="price-range-slider-text1">200</span></span>
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-2">₹<span id="price-range-slider-text2">1000</span></span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>




    )
}

export default Sidebar;

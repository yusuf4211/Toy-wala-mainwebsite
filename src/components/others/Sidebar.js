import React from 'react';
import '../../style/css/custom.css';

const Sidebar = () => {
    return (
      <div className="col-xxxl-2 col-xl-2">
      <aside className="collapse sidebar-filter" id="sidebar-filter">
        <div className="sidebar-filter-content">
          <div className="d-flex alig-tems-center justify-content-between sidebar-filter-header">
            <div className="h5">
              Filter
            </div>
            <div>
              <button className="close text-warning" type="button" data-toggle="collapse" data-target="#sidebar-filter" aria-expanded="false" aria-controls="sidebar-filter">
                <span className="ti-close" />
              </button>
            </div>
          </div>
          <div className="sidebar-filter-body">
            <div className="pt-3 product-categories">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-4 mt-2">Category</p>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name1" />
                <label className="custom-checkbox-label" htmlFor="category-name1">Kids Puzzle (120)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name2" />
                <label className="custom-checkbox-label" htmlFor="category-name2">Educational (50)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name3" />
                <label className="custom-checkbox-label" htmlFor="category-name3">Board Game (10)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name4" />
                <label className="custom-checkbox-label" htmlFor="category-name4">Building Block (25)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name5" />
                <label className="custom-checkbox-label" htmlFor="category-name5">Push and Pull (10)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name6" />
                <label className="custom-checkbox-label" htmlFor="category-name6">Musical Toys (27)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name7" />
                <label className="custom-checkbox-label" htmlFor="category-name7">Kids Room Decore (12)</label>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Price range</p>
              <div className="price-range-slider">
                <div className="price-range-slider-inputs">
                  <input id="price-range-slider" type="text" /><br />
                </div>
                <div className="d-flex justify-content-around">
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-3">₹<span id="price-range-slider-text1">200</span></span>
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-3">₹<span id="price-range-slider-text2">1000</span></span>
                </div>
              </div>
            </div>
            <div className="pt-4 mt-3 age-group">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Age Group</p>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group1" />
                <label className="custom-checkbox-label" htmlFor="age-group1">12 Years above</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group2" />
                <label className="custom-checkbox-label" htmlFor="age-group2">8- 11 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group3" />
                <label className="custom-checkbox-label" htmlFor="age-group3">5-7 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group4" />
                <label className="custom-checkbox-label" htmlFor="age-group4">3-4 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group5" />
                <label className="custom-checkbox-label" htmlFor="age-group5">Up to 2 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group6" />
                <label className="custom-checkbox-label" htmlFor="age-group6">Below 1 Years</label>
              </div> 
            </div>
          </div>
        </div>
      </aside>
    </div>


    )
}

export default Sidebar;

import React from 'react';
import '../../style/css/custom.css';

const Sorting = () => {
    return (
      <div className="row justify-content-end align-items-center pt-1 mx-0">
      <div className="d-flex p-2 align-items-center pr-xl-0">
        <span className="sprite-icon icon-sort-alt-dark w-20p" />
        <div><h6 className="text-uppercase mb-0 ml-1"> Sort By</h6></div>
        <div className="col pr-xl-0">
          <select className="custom-select select-arrow-warning bg-light">
            <option selected>Most Relevent</option>
            <option value={1}>One</option>
            <option value={2}>Two</option>
            <option value={3}>Three</option>
          </select>
        </div>
      </div>
      <div className="col-auto col col-max-xxs-12 d-flex h-100 pl-0 sidebar-filter-btn">
        <button className="btn btn-outline-primary btn-block rounded-pill h-100 d-flex justify-content-center align-items-center py-sm-2" type="button" data-toggle="collapse" data-target="#sidebar-filter" aria-expanded="false" aria-controls="sidebar-filter">
          <span><i className="fas fa-filter" /> <span>Filter</span></span>
        </button>
      </div>
    </div>


    )
}

export default Sorting;

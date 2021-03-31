import React from 'react';
import '../../style/css/custom.css';
import{sortsearchproduct, searchproduct} from '../../actions/product'
import {  useDispatch,useSelector } from "react-redux";
import { useHistory } from 'react-router-dom';

const SidebarSortingAll = () => {
  const dispatch=useDispatch()
  const { LOWERPRICESLUG,HIGHERPRICESEARCH} = useSelector(state => state);
  // eslint-disable-next-line
  const history = useHistory();

    return (
        <div className="row justify-content-end align-items-center pt-1 mx-0">
        <div className="d-flex p-2 align-items-center pr-xl-0">
          <span className="sprite-icon icon-sort-alt-dark w-20p" />
          <div><h6 className="text-uppercase mb-0 ml-1"> Sort By</h6></div>
          <div className="col pr-xl-0">
            <select onChange={(e)=>{
                  // let currentUrlParams = new URLSearchParams(window.location.search);
                  // currentUrlParams.set('page', 1);
                  // history.push(window.location.pathname + "?" + currentUrlParams.toString());
                  let searchParams = new URLSearchParams(window.location.search);
                  searchParams.set('page',1)
                          let newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + searchParams.toString();
                          window.history.pushState({path: newurl}, '', newurl);
              window.history.pushState({path:newurl},'',newurl);
              if(parseInt(e.target.value)===1)
              {
                dispatch(sortsearchproduct(LOWERPRICESLUG,HIGHERPRICESEARCH,"price",1))
                return 0
              }
              if(parseInt(e.target.value)===2)
              {
                dispatch(sortsearchproduct(LOWERPRICESLUG,HIGHERPRICESEARCH,"price",-1))
                return 0
              }
              if(parseInt(e.target.value)===3)
              {
                dispatch(sortsearchproduct(LOWERPRICESLUG,HIGHERPRICESEARCH,"datePosted",-1))
                return 0
              }
              if(parseInt(e.target.value)===4)
              {
                dispatch(sortsearchproduct(LOWERPRICESLUG,HIGHERPRICESEARCH,"views",-1))
                return 0
              }
              dispatch(searchproduct())
            }} placeholder="sortBy" className="custom-select select-arrow-warning bg-white">
            <option selected>Most Relevant</option>

              <option value={4} >Popularity</option>
              <option value={1}>Price -- Low to High</option>
              <option value={2}>Price -- High to Low
</option>
              <option value={3}>Newest First</option>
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

export default SidebarSortingAll;

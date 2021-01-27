import React,{useEffect} from 'react';
import '../../style/css/custom.css';
import {Link} from 'react-router-dom';
import {  useSelector } from "react-redux";
import loadjs from 'loadjs';
const Categories = () => {

  
  const {authenticated} = useSelector((state) => state);

  useEffect(() => {
    loadjs('/assets/js/jquery.min.js', function() {
        loadjs('/assets/plugins/slick/slick.min.js', function(){
        loadjs('/assets/js/custom.min.js', function() {})
   })
   })
  })

  
    return (
      <section className="categories-product pt-0 pb-2 px-sm-3">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 categories-product-slider">
            <div className="categories-product-carousel"> 
              <Link to="/toyvala-shop" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  All
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Actions
                </div>
              </Link>
              {/* <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'}> */}
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Bath Toys
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Board Games
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Eggs &amp; Dairy
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Indoor Outdoor Play
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card active text-center col-auto py-4">
                <div className="card-body px-3">
                  Puzzle
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Sport
                </div>
              </Link>
              <Link to={authenticated?process.env.PUBLIC_URL + '/toyvala-shop':process.env.PUBLIC_URL + '/shop'} className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Cars
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}

export default Categories;

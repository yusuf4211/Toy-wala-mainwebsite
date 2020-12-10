import React from 'react';
import '../../style/css/custom.css';

const Categories = () => {
    return (
      <section className="categories-product pt-0 pb-2 px-sm-3">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 categories-product-slider">
            <div className="categories-product-carousel"> 
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  All
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Actions
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Bath Toys
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Board Games
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Eggs &amp; Dairy
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Indoor Outdoor Play
                </div>
              </a>
              <a href="puzzle.html" className="card active text-center col-auto py-4">
                <div className="card-body px-3">
                  Puzzle
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Sport
                </div>
              </a>
              <a href="#" className="card text-center col-auto py-4">
                <div className="card-body px-3">
                  Cars
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    )
}

export default Categories;

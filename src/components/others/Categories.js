import React from 'react';
import '../../style/css/custom.css';

const Categories = () => {
    return (
        <section className="categories-product pt-0 pb-4">
        <div className="container">
          <div className="row">
            <div className="col-12 categories-product-slider">
              <div className="categories-product-carousel"> 
                <a href="categories.html" className="card text-center col-auto">
                  <img src="assets/images/categories/grocery.png" alt="imag" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Grocery</p>
                  </div>
                </a>
                <a href="abc" className="card text-center col-auto">
                  <img src="assets/images/categories/fruits-and-vegetables.png" alt="imae" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Fruits and Vegetables</p>
                  </div>
                </a>
                <a href="abc" className="card text-center col-auto">
                  <img src="assets/images/categories/snackes.png" alt="img" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Snacks</p>
                  </div>
                </a>
                <a href="abc" className="card text-center col-auto">
                  <img src="assets/images/categories/chocolate.png" alt="im" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Chocolates</p>
                  </div>
                </a>
                <a href="abc" className="card text-center col-auto">
                  <img src="assets/images/categories/eggs-dairy.png" alt="" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Eggs &amp; Dairy</p>
                  </div>
                </a>
                <a href="abc" className="card text-center col-auto">
                  <img src="assets/images/categories/household-Items.png" alt="" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Household Items</p>
                  </div>
                </a>
                <a href="abc" className="card text-center col-auto">
                  <img src="assets/images/categories/grocery.png" alt="" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Grocery</p>
                  </div>
                </a>
                <a href="avc" className="card text-center col-auto">
                  <img src="assets/images/categories/fruits-and-vegetables.png" alt="" className="img-fluid w-100" />
                  <div className="card-body">
                    <p>Fruits and Vegetables</p>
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

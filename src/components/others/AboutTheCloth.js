import React from 'react';
import '../../style/css/custom.css';

const AboutTheCloth = () => {
    return (
        <section className="banner">
        <div id="carouselExampleFade" className="carousel slide" data-ride="carousel">
          <ol className="carousel-indicators">
            <li data-target="#carouselExampleFade" data-slide-to={0} className="active" />
            <li data-target="#carouselExampleFade" data-slide-to={1} />
            <li data-target="#carouselExampleFade" data-slide-to={2} />
            <li data-target="#carouselExampleFade" data-slide-to={3} />
          </ol>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4">
                    <h1 className="heading-md p-0">50% <br />
                      Discount On<br />
                      Organic Products</h1>
                    <p className="p-0">‘Organic Tattva’ has grown on the principles of health, ecology &amp; care. They believe in working with a large number of accredited farmers who do not use or promote the use of pesticides.</p>
                    <a href="categories.html" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6">
                    <img src="assets/images/home-organic-products.png" alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4 order-2">
                    <h1 className="heading-md p-0">50% <br />
                      Discount On<br />
                      Organic Products</h1>
                    <p className="p-0">‘Organic Tattva’ has grown on the principles of health, ecology &amp; care. They believe in working with a large number of accredited farmers who do not use or promote the use of pesticides.</p>
                    <a href="product.html" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6 order-1">
                    <img src="assets/images/home-organic-products.png" alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4 order-lg-1">
                    <h1 className="heading-md p-0">50% <br />
                      Discount On<br />
                      Organic Products</h1>
                    <p className="p-0">‘Organic Tattva’ has grown on the principles of health, ecology &amp; care. They believe in working with a large number of accredited farmers who do not use or promote the use of pesticides.</p>
                    <a href="product.html" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6 order-1">
                    <img src="assets/images/home-organic-products.png" alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4 order-2">
                    <h1 className="heading-md p-0">50% <br />
                      Discount On<br />
                      Organic Products</h1>
                    <p className="p-0">‘Organic Tattva’ has grown on the principles of health, ecology &amp; care. They believe in working with a large number of accredited farmers who do not use or promote the use of pesticides.</p>
                    <a href="product.html" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6 order-1">
                    <img src="assets/images/home-organic-products.png" alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <a class="carousel-control-prev" href="#carouselExampleFade" role="button" data-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="sr-only">Previous</span>
          </a>
          <a class="carousel-control-next" href="#carouselExampleFade" role="button" data-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="sr-only">Next</span>
          </a> */}
        </div> 
      </section>
    )
}

export default AboutTheCloth;

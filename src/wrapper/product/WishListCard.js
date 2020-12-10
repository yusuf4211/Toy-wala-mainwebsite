import React from 'react'
// import WishListCardView from '../../components/product/WishListCardView';
// import '../../style/product.scss';

const WishListCard = () => {
    return (
      <section className="pt-4 px-lg-5 px-md-4 px-3">
      <div className="container-fluid pb-4 px-md-0 pl-sm-3">
        <h5>My Wishlist</h5>
      </div>
      <div className="container-fluid wishlist">
        <div className="row wishlist-card-titles d-none d-md-flex">
          <div className="col-md-20 py-3 d-md-flex justify-content-center align-items-center">
            <div className="font-weight-medium">Product Image</div>
          </div>
          <div className="col-md-20 py-3 d-md-flex justify-content-center align-items-center">
            <div className="font-weight-medium">Product Name</div>
          </div>
          <div className="col-md-20 py-3 d-md-flex justify-content-center align-items-center">
            <div className="font-weight-medium">Unit Price</div>
          </div>
          <div className="col-lg-20 col-md col-auto py-3 d-md-flex justify-content-center align-items-center">
            <div className="font-weight-medium">Add to Cart</div>
          </div>
          <div className="col-lg-20 col-auto py-3 d-md-flex justify-content-center align-items-center">
            <div className="font-weight-medium">Delete</div>
          </div>
        </div>
        <div className="row">
          <div className="wishlist-card col-md-12 col-sm-6 py-3">
            <div className="row wishlist-card-body py-md-3 py-3">
              <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                <div className="img-holder product-image d-flex"><img src="assets/images/product/product1.jpg" alt="" className="img-fluid w-100" /></div>
              </div>
              <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                <p className="font-weight-medium">Toys Name</p>
              </div>
              <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 py-1 d-flex justify-content-center align-items-center">
                <p className="font-weight-medium text-light-success">₹<span>450</span></p>
              </div>
              <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-1 d-md-flex justify-content-center align-items-center">
                <button className="btn btn-outline-primary btn-block px-md-3 px-2">Add to cart</button>
              </div>
              <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 p-0 d-md-flex justify-content-center align-items-center">
                <button className="btn text-warning"><i className="fas fa-trash-alt" /></button>
              </div>
            </div>
          </div>
          <div className="wishlist-card col-md-12 col-sm-6 py-3">
            <div className="row wishlist-card-body py-md-3 py-3">
              <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                <div className="img-holder product-image d-flex"><img src="assets/images/product/product1.jpg" alt="" className="img-fluid w-100" /></div>
              </div>
              <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                <p className="font-weight-medium">Toys Name</p>
              </div>
              <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 py-1 d-flex justify-content-center align-items-center">
                <p className="font-weight-medium text-light-success">₹<span>450</span></p>
              </div>
              <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-1 d-md-flex justify-content-center align-items-center">
                <button className="btn btn-outline-primary btn-block px-md-3 px-2">Add to cart</button>
              </div>
              <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 p-0 d-md-flex justify-content-center align-items-center">
                <button className="btn text-warning"><i className="fas fa-trash-alt" /></button>
              </div>
            </div>
          </div>
          <div className="wishlist-card col-md-12 col-sm-6 py-3">
            <div className="row wishlist-card-body py-md-3 py-3">
              <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                <div className="img-holder product-image d-flex"><img src="assets/images/product/product1.jpg" alt="" className="img-fluid w-100" /></div>
              </div>
              <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                <p className="font-weight-medium">Toys Name</p>
              </div>
              <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 py-1 d-flex justify-content-center align-items-center">
                <p className="font-weight-medium text-light-success">₹<span>450</span></p>
              </div>
              <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-1 d-md-flex justify-content-center align-items-center">
                <button className="btn btn-outline-primary btn-block px-md-3 px-2">Add to cart</button>
              </div>
              <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 p-0 d-md-flex justify-content-center align-items-center">
                <button className="btn text-warning"><i className="fas fa-trash-alt" /></button>
              </div>
            </div>
          </div>
          <div className="wishlist-card col-md-12 col-sm-6 py-3">
            <div className="row wishlist-card-body py-md-3 py-3">
              <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                <div className="img-holder product-image d-flex"><img src="assets/images/product/product1.jpg" alt="" className="img-fluid w-100" /></div>
              </div>
              <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                <p className="font-weight-medium">Toys Name</p>
              </div>
              <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 py-1 d-flex justify-content-center align-items-center">
                <p className="font-weight-medium text-light-success">₹<span>450</span></p>
              </div>
              <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-1 d-md-flex justify-content-center align-items-center">
                <button className="btn btn-outline-primary btn-block px-md-3 px-2">Add to cart</button>
              </div>
              <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 p-0 d-md-flex justify-content-center align-items-center">
                <button className="btn text-warning"><i className="fas fa-trash-alt" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid my-md-5 my-4">
        <di className="row justify-content-end">
          <div className="col-auto pr-md-0">
            <button className="btn btn-primary px-sm-5">Move Wishtlist to Cart</button>
          </div>
        </di>
      </div>
    </section>

    )
}

export default WishListCard;

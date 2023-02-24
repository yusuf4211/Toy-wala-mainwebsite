import React, { useState, useRef, useEffect } from "react";
import "../../style/css/plugins.css";

import { useToasts } from "react-toast-notifications";
import { Link } from "react-router-dom";

import "../../style/css/custom.css";
import "../../style/css/product.scss";

import { useSelector, useDispatch } from "react-redux";
import { deletewishlist } from "../../actions/wishlist";
import {
  addcart,
  fetchbuynowslug,
  fetchbuynowquantity,
  buynowcart,
} from "../../actions/cart";
import { Redirect } from "react-router-dom";
import { productdetail, productslug } from "../../actions/product";
import Select from "react-select";

import {
  FacebookShareButton,
  WhatsappShareButton,
  TelegramShareButton,
  TwitterShareButton,
} from "react-share";
import {
  FacebookIcon,
  WhatsappIcon,
  TelegramIcon,
  TwitterIcon,
} from "react-share";

import { Button, Container, Header, Segment, Grid } from "semantic-ui-react";

const ProductInfoView = () => {
  const {
    CARTITEMS,
    PRODUCTBYSLUG,
    authenticated,
    WISHLIST,
    AVAILABLEVARIANTS,
    SLUG,
  } = useSelector((state) => state);
  console.log(
    "slugiiiiii is here",
    PRODUCTBYSLUG?.selectedVariant?.variant[1]?.value
  );

  // const { CARTITEMS, CARTDETAIL } = useSelector((state) => state);
  // console.log("CARTITEMS", CARTITEMS[0].cod === false ? "undefined" : null);
  const [quantityCount, setQuantityCount] = useState(1);
  // eslint-disable-next-line
  const [selectedOption, setselectedOption] = useState("");
  const handleChange = (selectedOption) => {
    setselectedOption(selectedOption);
    // console.log("log the selectedOP +========>", selectedOption);
    if (PRODUCTBYSLUG.slug !== selectedOption.value) {
      dispatch(productslug(selectedOption.value));
      setTimeout(function () {
        handleClick1();
        dispatch(productdetail(null));
      }, 500);
    }
  };
  const myRefname1 = useRef(null);
  // const customStyles = {
  //   option: (provided, state) => ({
  //     ...provided,
  //     borderBottom: '1px dotted pink',
  //     color: state.isSelected ? 'red' : 'blue',
  //     padding: 20,
  //   }),
  //   control: () => ({
  //     // none of react-select's styles are passed to <Control />
  //     width: 200,
  //   }),
  //   singleValue: (provided, state) => {
  //     const opacity = state.isDisabled ? 0.5 : 1;
  //     const transition = 'opacity 300ms';

  //     return { ...provided, opacity, transition };
  //   }
  // }

  //for share link variable
  const [shareLink, setShareLink] = useState(false);
  const [redirect, setRedirect] = useState(false);
  const myRefname = useRef(null);
  const handleClick = () => {
    // myRefname.current.focus();
    myRefname.current.dispatchEvent(
      new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      })
    );
  };
  const handleClick1 = () => {
    // myRefname.current.focus();
    myRefname1.current.dispatchEvent(
      new MouseEvent("click", {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      })
    );
  };
  const { addToast } = useToasts();
  const dispatch = useDispatch();
  const addToWishlist = (productId, addToast) => {
    if (authenticated === true) dispatch(deletewishlist([productId], addToast));
    else {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick();
    }
  };
  const addToCart = (productId, quantity, addToast) => {
    if (authenticated === true)
      dispatch(addcart(productId, quantity, addToast));
    else {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick();
    }
  };

  //  setCod(
  //    CARTDATA.products
  //      ?.filter((item, index) => item?.cod === false)
  //      .map((item) => {
  //        return false;
  //      })
  //  );

  useEffect(() => {
    // dispatch(productreviews([]))
    //   dispatch(productslug((window.location.href.split("/"))[4]))
    //   dispatch(loadProductDetails())
    //   dispatch(loadSimilarProducts((window.location.href.split("/"))[4]))
    //   dispatch(loadProductReviews((window.location.href.split("/"))[4],0))
    //   // setTimeout(function(){ setShow(true) }, 1000);
    //  if(PRODUCTBYSLUG.slug){
    //  }
    // var index = AVAILABLEVARIANTS.findIndex(
    //   (x) => x.value === (window.location.href.split("/"))[4]
    // );
    // console.log("rohan",index)
    // setselectedOption({
    //   "label":AVAILABLEVARIANTS[index].label,
    //   "value":AVAILABLEVARIANTS[index].value
    // })
  }, [AVAILABLEVARIANTS]);
  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/buynow`} />;
  }

  return (
    <div className="col-lg-7 pl-lg-5 pl-4 pt-lg-5 pt-4 pr-5 ">
      <div className="product-view-details">
        <h5
          style={{ marginTop: window.innerWidth <= 1000 ? "" : "-48px" }}
          className=" text-capitalize"
          id=""
        >
          {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.catalogueName : ""}
        </h5>
        <p className="text-gray">By Toyvala</p>
        <br />
        <p className="text-gray">
          Product MRP:{" "}
          <span className="cross">
            <span> ₹</span>
            {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.mrp : ""}
          </span>
        </p>
        <p>
          Offer price :
          <span>
            <span className="pl-2">₹</span>
            {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.price : ""}
          </span>
          <small className="pl-2">
            (you save ₹
            {PRODUCTBYSLUG !== null
              ? PRODUCTBYSLUG.mrp - PRODUCTBYSLUG.price
              : ""}
            ){" "}
          </small>
        </p>

        <div class="mt-4">
          <p class="mb-2">Variants</p>
          {/* <small> {PRODUCTBYSLUG!==null&&PRODUCTBYSLUG.selectedVariant.variant[0]?PRODUCTBYSLUG.selectedVariant.variant[0].parentVariant.variantName:""}
                    {PRODUCTBYSLUG.selectedVariant.variant[0]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[0]?PRODUCTBYSLUG.selectedVariant.variant[0].value:""}</small><br></br>
                <small>{PRODUCTBYSLUG.selectedVariant.variant[1]?" "+PRODUCTBYSLUG.selectedVariant.variant[1].parentVariant.variantName:""}
                {PRODUCTBYSLUG.selectedVariant.variant[1]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[1]?PRODUCTBYSLUG.selectedVariant.variant[1].value:""}</small>{PRODUCTBYSLUG.selectedVariant.variant[1]?(<br></br>):null}
               <small> {PRODUCTBYSLUG.selectedVariant.variant[2]?" "+PRODUCTBYSLUG.selectedVariant.variant[2].parentVariant.variantName:""}
                {PRODUCTBYSLUG.selectedVariant.variant[2]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[2]?PRODUCTBYSLUG.selectedVariant.variant[2].value:""}</small>{PRODUCTBYSLUG.selectedVariant.variant[2]?(<br></br>):null} */}
        </div>
        <div style={{ display: "none" }}>
          <Link
            to={{
              pathname: process.env.PUBLIC_URL + "/product-details/" + SLUG,
            }}
          >
            <button ref={myRefname1}></button>
          </Link>
        </div>
        {/* {console.log(
          " url Path =>>>>>>>>>>>>cccccccccc",
          `${process.env.PUBLIC_URL}product-details/${SLUG}`
        )} */}
        <div style={{ width: "100%" }}>
          <div className="row">
            {AVAILABLEVARIANTS && AVAILABLEVARIANTS.length > 0
              ? AVAILABLEVARIANTS.map((value, index) => {
                  console.log("array Array 1----->", value?.value);
                  if (index === 10000) {
                    return <p>Select Value</p>;
                  } else {
                    return (
                      <div className="col-md-3">
                        {/* {alert(PRODUCTBYSLUG.selectedVariant.variant[0].value)} */}
                        <p className="text-capitalize">{value.name}</p>
                        <Select
                          // styles={customStyles}
                          theme={(theme) => ({
                            ...theme,
                            borderRadius: 0,
                            marginRight: 15,
                            colors: {
                              ...theme.colors,
                              // primary25: '#e56c25',
                              primary: "#e56c25",
                            },
                          })}
                          defaultValue={{
                            label:
                              PRODUCTBYSLUG?.selectedVariant?.variant[index]
                                ?.value,
                            // value: PRODUCTBYSLUG?.slug,
                          }}
                          onChange={handleChange}
                          options={value.value}
                        />
                      </div>
                    );
                  }
                })
              : null}
          </div>
        </div>
        {/*        
            {AVAILABLEVARIANTS && AVAILABLEVARIANTS.length > 0
          ? AVAILABLEVARIANTS.map((value, index) => {
            console.log("array Array 1----->",value);
            if (index === 10000) {
              return (
                <p>Select Value</p>
              );
            }
            else {
              return (
               <>
                 <Link to={{ pathname: process.env.PUBLIC_URL + "/product-details/" + value.slug }}>                                 

                <span  onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                   }} style={{
                   height: "60px",
                   width: "40px",
                   paddingLeft:"10px",
                   marginTop:"10px",
                   paddingRight:"10px",
                   paddingTop:"6px",
                   paddingBottom:"6px",
                   fontSize:"12px",
                  //  fontFamily: "auto",
                   whiteSpace: "nowrap",
                  //  textTransform: "capitalize",
                   cursor: "pointer",
                   textAlign: "center",
                   marginBottom: "30px",
                   marginRight: "5px",
                   border: PRODUCTBYSLUG.slug===value.slug ? ("2px solid #e56c25") : "1px solid rgb(0, 0, 0,0.7)"
                }}>
                  {value.selectedVariant.variant[0]?(value.selectedVariant.variant[0].parentVariant.variantName):null}
                  {value.selectedVariant.variant[0]?("-"):null}
                  {value.selectedVariant.variant[0]?(value.selectedVariant.variant[0].value):null}
                
                  {value.selectedVariant.variant[1]?(","):null}
                  {value.selectedVariant.variant[1]?(value.selectedVariant.variant[1].parentVariant.variantName):null}
                  {value.selectedVariant.variant[1]?("-"):null}
                  {value.selectedVariant.variant[1]?(value.selectedVariant.variant[1].value):null}
                  {value.selectedVariant.variant[2]?",":null}

                  {value.selectedVariant.variant[2]?(value.selectedVariant.variant[2].parentVariant.variantName):null}
                  {value.selectedVariant.variant[2]?("-"):null}
                  {value.selectedVariant.variant[2]?(value.selectedVariant.variant[2].value):null}
                  </span>
                </Link>
                </>
              );
            }
          })
          : null} */}

        {PRODUCTBYSLUG.stock === 0 ? (
          <>
            <p
              className="mt-3"
              style={{ color: "#e56c25", fontWeight: "bold", fontSize: "30px" }}
            >
              Out Of Stock
            </p>
          </>
        ) : null}

        {PRODUCTBYSLUG.stock > 0 && PRODUCTBYSLUG.stock < 10 ? (
          <p className="mt-4" style={{ color: "#e56c25", fontWeight: "bold" }}>
            {PRODUCTBYSLUG.stock} Units Left
          </p>
        ) : null}
        <div className="pro-details-quality text-center mt-4">
          <div
            style={{ display: PRODUCTBYSLUG.stock > 0 ? "" : "none" }}
            className="cart-plus-minus mt-md-0 mt-3"
          >
            <button
              onClick={() =>
                setQuantityCount(quantityCount > 1 ? quantityCount - 1 : 1)
              }
              className="dec qtybutton"
            >
              -
            </button>
            <input
              className="cart-plus-minus-box"
              type="text"
              value={quantityCount}
              readOnly
            />
            <button
              onClick={() => {
                if (quantityCount + 1 > 2) {
                  addToast(
                    "Maximum quantity of 2 can be added for this product",
                    { appearance: "error", autoDismiss: true }
                  );
                  return 0;
                }
                if (quantityCount + 1 > PRODUCTBYSLUG.stock) {
                  addToast("You have added all available stock", {
                    appearance: "error",
                    autoDismiss: true,
                  });
                  return 0;
                }
                setQuantityCount(quantityCount + 1);
              }}
              className="inc qtybutton"
            >
              +
            </button>
          </div>
        </div>

        <div
          style={{ display: PRODUCTBYSLUG.stock > 0 ? "" : "none" }}
          className="pt-4 row mx-lg-0 justicy-content-md-left justicy-content-md-center"
        >
          <div className="pb-3 pl-md-0 mx-md-0 mx-auto">
            <span
              style={{
                marginRight: "6em",
                display: PRODUCTBYSLUG.stock > 0 ? "" : "none",
              }}
              onClick={() =>
                addToCart(PRODUCTBYSLUG._id, quantityCount, addToast)
              }
              className="btn button-padding btn-outline-primary text-uppercase mr-5 ml-md-0 ml-5"
            >
              {/* <span onClick={()=>addToCart(PRODUCTBYSLUG._id,addToast)} className="btn btn-block px-xl-5 py-md-3 btn-outline-primary text-uppercase"> */}
              <span
                className="fas fa-shopping-cart mr-2 "
                style={{ marginTop: "12px" }}
              />{" "}
              Add to Cart
            </span>
          </div>
          <div className="col-lg-4 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-1 px-lg-0 mb-sm-4 mb-3 text-center">
            <button
              onClick={() => {
                if (authenticated === false) {
                  addToast("Please Login", {
                    appearance: "error",
                    autoDismiss: true,
                  });
                  handleClick();
                } else {
                  dispatch(fetchbuynowslug(PRODUCTBYSLUG._id));
                  dispatch(fetchbuynowquantity(quantityCount));
                  dispatch(buynowcart());
                  setRedirect(true);
                }
              }}
              className="btn btn-primary text-uppercase button-padding"
            >
              Buy Now
            </button>
          </div>

          <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3 text-md-left text-center">
            <span
              style={{
                cursor: "pointer",
              }}
              onClick={() => addToWishlist(PRODUCTBYSLUG.productId, addToast)}
              className="btn-block py-md-2 text-warning text-uppercase pl-0 "
            >
              {WISHLIST.findIndex(
                (x) => x.productId === PRODUCTBYSLUG.productId
              ) === -1 ? (
                <i className="ti-heart mr-2 font-weight-bold" />
              ) : (
                <i className="fa fa-heart mr-2 font-weight-bold" />
              )}
              <b> Add to Wishlist</b>
            </span>
          </div>
          <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3 text-md-left text-center">
            <div className="col-12">
              <button
                type="button"
                onClick={() => setShareLink(!shareLink)}
                className="btn btn-primary pr-3 mb-1"
              >
                Share
              </button>
            </div>

            {shareLink && (
              <Container
                className="container share-icons"
                style={{
                  padding: "5px",
                  backgroundColor: "#D3D3D3",
                  borderRadius: "10px",
                }}
              >
                <Segment className="col-12 p-7 justify-content-center d-flex justify-content-center align-content-center">
                  <FacebookShareButton
                    className="p-1"
                    url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                    quote={"Product Detail"}
                  >
                    <FacebookIcon
                      logoFillColor="white"
                      size={38}
                      round={true}
                    ></FacebookIcon>
                  </FacebookShareButton>

                  <WhatsappShareButton
                    className="p-1"
                    title="Product Detail"
                    url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                  >
                    <WhatsappIcon logoFillColor="red" size={38} round={true}>
                      {" "}
                    </WhatsappIcon>
                  </WhatsappShareButton>

                  <TwitterShareButton
                    className="p-1"
                    title="Product Detail"
                    url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                  >
                    <TwitterIcon logoFillColor="red" size={38} round={true}>
                      {" "}
                    </TwitterIcon>
                  </TwitterShareButton>

                  <TelegramShareButton
                    className="p-1"
                    url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                    title={"Product Detail"}
                  >
                    <TelegramIcon
                      logoFillColor="white"
                      size={38}
                      round={true}
                    ></TelegramIcon>
                  </TelegramShareButton>

                  {/* <WhatsappShareButton className="p-1"
                    title= "Product Detail"
                    url = "https://www.youtube.com/embed/PsvIGc0HsG4"
                    >
                      <WhatsappIcon logoFillColor = "red" size = {38} round = {true}> </WhatsappIcon>
              </WhatsappShareButton> */}
                </Segment>
              </Container>
            )}
          </div>
        </div>
        <div>
          {PRODUCTBYSLUG.stock === 0 ? (
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3">
                <span
                  onClick={() =>
                    addToWishlist(PRODUCTBYSLUG.productId, addToast)
                  }
                  className="btn btn-block text-left py-md-3 text-warning text-uppercase d-inline"
                >
                  {WISHLIST.findIndex(
                    (x) => x.productId === PRODUCTBYSLUG.productId
                  ) === -1 ? (
                    <i className="ti-heart mr-2" />
                  ) : (
                    <i className="fa fa-heart mr-2" />
                  )}
                  Add to Wishlist
                </span>
              </div>
              <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3 text-md-left text-center ">
                <div className="col-12">
                  <button
                    type="button"
                    onClick={() => setShareLink(!shareLink)}
                    className="btn btn-primary pr-3 mb-1"
                  >
                    Share
                  </button>
                </div>

                {shareLink && (
                  <Container
                    className="container share-icons"
                    style={{
                      padding: "5px",
                      backgroundColor: "#D3D3D3",
                      borderRadius: "10px",
                    }}
                  >
                    <Segment className="col-12 p-7 justify-content-center d-flex justify-content-center align-content-center">
                      <FacebookShareButton
                        className="p-1"
                        url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                        quote={"Product Detail"}
                      >
                        <FacebookIcon
                          logoFillColor="white"
                          size={38}
                          round={true}
                        ></FacebookIcon>
                      </FacebookShareButton>

                      <WhatsappShareButton
                        className="p-1"
                        title="Product Detail"
                        url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                      >
                        <WhatsappIcon
                          logoFillColor="red"
                          size={38}
                          round={true}
                        >
                          {" "}
                        </WhatsappIcon>
                      </WhatsappShareButton>

                      <TwitterShareButton
                        className="p-1"
                        title="Product Detail"
                        url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                      >
                        <TwitterIcon logoFillColor="red" size={38} round={true}>
                          {" "}
                        </TwitterIcon>
                      </TwitterShareButton>

                      <TelegramShareButton
                        className="p-1"
                        url={`https://www.toyvala.com/${process.env.PUBLIC_URL}product-details/${SLUG}`}
                        title={"Product Detail"}
                      >
                        <TelegramIcon
                          logoFillColor="white"
                          size={38}
                          round={true}
                        ></TelegramIcon>
                      </TelegramShareButton>

                      {/* <WhatsappShareButton className="p-1"
                 title= "Product Detail"
                 url = "https://www.youtube.com/embed/PsvIGc0HsG4"
                 >
                   <WhatsappIcon logoFillColor = "red" size = {38} round = {true}> </WhatsappIcon>
           </WhatsappShareButton> */}
                    </Segment>
                  </Container>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
      {PRODUCTBYSLUG?.isReturnable === true ? (
        <>
          <span class=" btn-block text-left font-weight-bold">
            {/* <i class="ti-arrow-circle-down mr-2">
       </i>COD Available */}
            <i
              class="fa fa-check-circle mr-2 text-success pb-0 font-weight-bold"
              aria-hidden="true"
              style={{
                fontSize: "15px",
                paddingTop: "19px",
              }}
            ></i>{" "}
            Return Available
          </span>
        </>
      ) : (
        <>
          <span class=" btn-block text-left font-weight-bold">
            {/* <i class="ti-arrow-circle-down mr-2">
       </i>COD Available */}
            <i
              class="fa fa-check-circle mr-2 text-danger pb-0 font-weight-bold"
              aria-hidden="true"
              style={{
                fontSize: "15px",
                paddingTop: "19px",
              }}
            ></i>{" "}
            Return Not Available
          </span>
          {
            // console.log(
            //   "cardItems-----------",
            PRODUCTBYSLUG?.cod === true ? (
              <span class="btn-block text-left font-weight-bold">
                {/* <i class="ti-arrow-circle-down mr-2">
       </i>COD Available */}
                <i
                  class="fa fa-check-circle mr-2 text-success pt-0"
                  aria-hidden="true"
                  style={{
                    fontSize: "15px",
                  }}
                ></i>
                COD Available
              </span>
            ) : (
              <span class="btn-block text-left font-weight-bold">
                {/* <i class="ti-arrow-circle-down mr-2">
       </i>COD Available */}
                <i
                  class="fa fa-check-circle mr-2 text-danger pt-0"
                  aria-hidden="true"
                  style={{
                    fontSize: "15px",
                  }}
                ></i>
                COD Not Available
              </span>
            )
            // )
          }
        </>
      )}

      <button
        style={{ display: "none" }}
        ref={myRefname}
        class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open"
        data-toggle="modal"
        href="#login-signup-modal"
        aria-expanded="false"
        aria-controls="login-signup-modal-title"
        data-href="#login"
      ></button>
    </div>
  );
};

export default ProductInfoView;

import React, { useEffect, lazy, useState } from "react";
import Layout from "../layout/LayoutOne";
// import '../style/product.scss';
import "../style/css/custom.css";
import "../style/css/_preloader.scss";
import { Link } from "react-router-dom";

// eslint-disable-next-line
// import ImageGallery from '../wrapper/product/ImageGallery';
import { useDispatch, useSelector } from "react-redux";
import {
  productslug,
  loadProductDetails,
  loadSimilarProducts,
  variantavailable,
  loadProductReviews,
  productreviews,
} from "../actions/product";

import ProductInfoView from "../components/product/ProductInfoView";
// import ProductSimilar from "../components/others/ProductSimiliar";
import ReviewRating from "../components/others/ReviewRating";
import AdditionalInformation from "../components/product/AdditionalInformation";
const ImageGallery = lazy(() => import("../wrapper/product/ImageGallery"));
const ProductSimilar = lazy(() =>
  import("../components/others/ProductSimiliar")
);

const ProductDetails = () => {
  const dispatch = useDispatch();
  // eslint-disable-next-line
  const { PRODUCTBYSLUG, PRODUCTSIMILAR, authenticated, AVAILABLEVARIANTS } =
    useSelector((state) => state);
  // console.log("PRODUCTBYSLUG", PRODUCTBYSLUG.cod);
  const slug = decodeURIComponent(window.location.href.split("/")[4]);
  // eslint-disable-next-line
  const [show, setShow] = useState(true);
  useEffect(() => {
    dispatch(productreviews([]));
    dispatch(productslug(slug));
    dispatch(variantavailable([]));
    dispatch(loadProductDetails());
    dispatch(loadSimilarProducts(slug));
    dispatch(loadProductReviews(slug, 0));
    // setTimeout(function(){ setShow(true) }, 1000);
  }, [dispatch, slug, authenticated]);
  return (
    <>
      {PRODUCTBYSLUG !== null && AVAILABLEVARIANTS.length > 0 ? (
        <Layout>
          <div>
            <div class="pt-3 bg-white">
              <div class="container-fluid px-md-5 mx-md-5 ">
                <div class="row">
                  <nav aria-label="breadcrumb">
                    <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
                      <li class="breadcrumb-item">
                        {/* <Link to="/">Home</Link> */}
                      </li>
                      {PRODUCTBYSLUG &&
                      PRODUCTBYSLUG.category &&
                      PRODUCTBYSLUG.category.category ? (
                        <li class="breadcrumb-item text-capitalize">
                          <Link
                            to={{
                              pathname: authenticated
                                ? process.env.PUBLIC_URL +
                                  "/toyvala-shop/" +
                                  PRODUCTBYSLUG.category.category.slug +
                                  "?page=1"
                                : process.env.PUBLIC_URL +
                                  "/shop/" +
                                  PRODUCTBYSLUG.category.category.slug +
                                  "?page=1",
                            }}
                          >
                            {PRODUCTBYSLUG.category.category.slug
                              .replaceAll("-", " ")
                              .replace(/\d/g, "")}
                          </Link>
                        </li>
                      ) : null}
                      {/* {PRODUCTBYSLUG&&PRODUCTBYSLUG.category&&PRODUCTBYSLUG.category.category?(
                       <li class="breadcrumb-item text-capitalize">{PRODUCTBYSLUG.category.category.slug.replaceAll("-"," ").replace(/\d/g,'')}</li>):null
                        }  */}
                      {PRODUCTBYSLUG &&
                      PRODUCTBYSLUG.category &&
                      PRODUCTBYSLUG.category.sub1 ? (
                        <li class="breadcrumb-item text-capitalize">
                          <Link
                            to={{
                              pathname: authenticated
                                ? process.env.PUBLIC_URL +
                                  "/toyvala-shop/" +
                                  PRODUCTBYSLUG.category.category.slug +
                                  "/" +
                                  PRODUCTBYSLUG.category.sub1.slug +
                                  "?page=1"
                                : process.env.PUBLIC_URL +
                                  "/shop/" +
                                  PRODUCTBYSLUG.category.category.slug +
                                  "/" +
                                  PRODUCTBYSLUG.category.sub1.slug +
                                  "?page=1",
                            }}
                          >
                            {PRODUCTBYSLUG.category.sub1.slug
                              .replaceAll("-", " ")
                              .replace(/\d/g, "")}
                          </Link>
                        </li>
                      ) : null}
                      {/* {PRODUCTBYSLUG&&PRODUCTBYSLUG.category&&PRODUCTBYSLUG.category.sub1?( <li class="breadcrumb-item text-capitalize">{PRODUCTBYSLUG.category.sub1.slug.replaceAll("-"," ").replace(/\d/g,'')}</li>):null }  */}

                      {/* {window.location.href.includes("product-details")?( <li style={{textTransform:"capitalize"}} className="breadcrumb-item active" aria-current="page">{PRODUCTBYSLUG.catalogueName}</li>):null} */}
                    </ol>
                  </nav>
                </div>
              </div>
            </div>{" "}
            <section className="pt-4">
              <div className="container-fluid px-md-5 mx-md-5">
                <div className="row">
                  {/* {console.log(
                    "priodyct detaioslssssdghsdfg======================",
                    PRODUCTBYSLUG.productCatalogue.thumbnail
                  )} */}
                  {show === true ? (
                    <ImageGallery
                      youtube={
                        PRODUCTBYSLUG?.selectedVariant &&
                        PRODUCTBYSLUG?.selectedVariant?.imageUrls?.length > 0
                          ? PRODUCTBYSLUG?.selectedVariant?.youtubeUrl
                          : PRODUCTBYSLUG?.productCatalogue?.youtubeUrl
                      }
                      product={
                        PRODUCTBYSLUG?.selectedVariant &&
                        PRODUCTBYSLUG?.selectedVariant?.imageUrls.length > 0
                          ? PRODUCTBYSLUG?.selectedVariant?.imageUrls
                          : PRODUCTBYSLUG?.productCatalogue?.imageUrls
                      }
                      thumbnail={
                        // PRODUCTBYSLUG.productCatalogue&&
                        // PRODUCTBYSLUG.productCatalogue.length>0?
                        PRODUCTBYSLUG?.productCatalogue?.thumbnail
                        // :""
                      }
                    />
                  ) : null}
                  <ProductInfoView />
                </div>
                <AdditionalInformation />
                <ReviewRating
                  product={PRODUCTBYSLUG}
                  review={PRODUCTBYSLUG.reviews}
                />
              </div>
            </section>
            {PRODUCTSIMILAR && PRODUCTSIMILAR.length > 3 ? (
              <ProductSimilar product={PRODUCTSIMILAR} />
            ) : null}
          </div>
        </Layout>
      ) : (
        <div className="flone-preloader-wrapper">
          <div className="flone-preloader">
            <span></span>
            <span></span>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;

import React from "react";
import "../../style/css/plugins.css";

import "../../style/css/custom.css";
import { useSelector } from "react-redux";
import ReactHtmlParser from "react-html-parser";
import ShortDescription from "../../pages/ShortDescription";
import { useEffect } from "react";

const AdditionalInformation = () => {
  const { PRODUCTBYSLUG, SLUG } = useSelector((state) => state);
  console.log("productBySlug ===> ", PRODUCTBYSLUG.ageGroup);
  // console.log("slugiiiiii is here", SLUG);
  // useEffect(() =>
  // {
  //  ShortDescription(PRODUCTBYSLUG);
  // },[])
  //ShortDescription({PRODUCTBYSLUG});
  const showDate = (data) => {
    var d = new Date(data);
    var date = d.getDate();
    var months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "June",
      "July",
      "Aug",
      "Sept",
      "Oct",
      "Nov",
      "Dec",
    ];
    var month = d.getMonth(); // Since getMonth() returns month from 0-11 not 1-12
    var year = d.getFullYear();
    var dateStr = date + " " + months[month] + " " + year;
    // var res =
    return dateStr;
  };
  return (
    <div className="container-fluid " style={{ marginRight: "-10px" }}>
      <div></div>
      <div className="row  pb-0 ">
        <div className="product-detail-card pr-5">
          <h6>Brand Details</h6>
          <h5 className="mb-2">
            {" "}
            {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.brand?.name : null}{" "}
          </h5>
          <p>
            {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.brand?.description : null}
          </p>
          {/* <p>Known for their numerous health benefits, Millets have been a part of the Indian food culture for thousands of years. Millets can be used to prepare a range of mouth-watering dishes.</p>
          <p>
            At Aashirvaad, we value the goodness that comes from tradition. Aashirvaad brings to you Superfoods to make your family Super Fit. Aashirvaad Nature's Superfoods have been expertly sourced, carefully processed and hygienically packed to ensure you the best of nutrition and taste. All these Superfoods come loaded with nutritional benefits - Rich in Dietary Fibre, Source of Protein, Naturally Gluten Free. Further, each Superfood offers additional nutritional benefits specific to the flour!</p> */}
        </div>
      </div>
      <div className="row section pb-0 ">
        <div className="product-detail-card pr-5">
          <h6>Short Description</h6>
          <p>
            {" "}
            {PRODUCTBYSLUG !== null
              ? ReactHtmlParser(PRODUCTBYSLUG.productCatalogue.shortDescription)
              : ""}
          </p>
          {/* <p>Known for their numerous health benefits, Millets have been a part of the Indian food culture for thousands of years. Millets can be used to prepare a range of mouth-watering dishes.</p>
          <p>
            At Aashirvaad, we value the goodness that comes from tradition. Aashirvaad brings to you Superfoods to make your family Super Fit. Aashirvaad Nature's Superfoods have been expertly sourced, carefully processed and hygienically packed to ensure you the best of nutrition and taste. All these Superfoods come loaded with nutritional benefits - Rich in Dietary Fibre, Source of Protein, Naturally Gluten Free. Further, each Superfood offers additional nutritional benefits specific to the flour!</p> */}
        </div>
      </div>
      <div className="row section pb-0 pb-0 pr-5">
        <div className="product-detail-card">
          <h6>Long Description</h6>

          <p>
            {" "}
            {PRODUCTBYSLUG !== null
              ? ReactHtmlParser(PRODUCTBYSLUG.productCatalogue.longDescription)
              : ""}
          </p>

          {/* <p>Jowar Flour, Flaked Rice Flour, Starch, Ragi Flour, Dehydrated Potato, Milk Solids, Thickener (INS 415), Psyllium Husk Powder, Emulsifier (INS 471) and Iodised Salt.
          </p> */}
        </div>
      </div>
      {PRODUCTBYSLUG !== null &&
      PRODUCTBYSLUG.selectedVariant &&
      PRODUCTBYSLUG.selectedVariant.specification &&
      PRODUCTBYSLUG.selectedVariant.specification.length > 0 ? (
        <div className="row section pb-0 pb-0 px-3 px-sm-0">
          <div className="product-detail-card">
            <h6>Specifications</h6>

            <ul className="list-group list-group-flush border-0 w-100">
              {PRODUCTBYSLUG !== null &&
              PRODUCTBYSLUG.selectedVariant &&
              PRODUCTBYSLUG.selectedVariant.specification &&
              PRODUCTBYSLUG.selectedVariant.specification.length > 0
                ? PRODUCTBYSLUG.selectedVariant.specification.map(
                    (value, index) => {
                      return (
                        <>
                          {value.name !== "" ? (
                            <li className="list-group-item d-flex p-0">
                              <div className="bg-lighter-gray col-md-3 py-3">
                                <li> {value.name}</li>
                              </div>
                              <div className="col-md-8 py-3">
                                {" "}
                                {value.value}
                              </div>
                            </li>
                          ) : null}
                        </>
                      );
                    }
                  )
                : null}
            </ul>
          </div>
        </div>
      ) : null}

      <div className="row section pb-0 pr-5">
        <div className="product-detail-card col-12 px-0">
          <h6 className="mb-2">Product Information</h6>
        </div>
        <div className="col-12 px-0">
          <div className="row">
            <div className="col-md-6 pr-md-5">
              <div className="card border-0 pr-md-5">
                <ul className="list-group list-group-flush border-0 w-100">
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Brand
                    </div>
                    <div className="col-6 py-3">
                      {" "}
                      {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.brand.name : ""}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      HSN Code
                    </div>
                    <div className="col-6 py-3">
                      {" "}
                      {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.hsnCode : ""}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Age Group{" "}
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG.ageGroup.minAge === 0 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 1
                        ? "Upto 1 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 0 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 2
                        ? "Upto 2 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 3 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 4
                        ? "3-4 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 1 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 5
                        ? "1-5 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 5 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 7
                        ? "5-7 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 1 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 8
                        ? "1-8 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 1 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 10
                        ? "1-10 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 8 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 11
                        ? "8-11 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 1 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 12
                        ? "1-12 Years"
                        : null}
                      {PRODUCTBYSLUG.ageGroup.minAge === 12 &&
                      PRODUCTBYSLUG.ageGroup.maxAge === 100
                        ? "12 years above"
                        : null}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      SKU
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.sku : ""}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Manufacturer/Importer Address
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null
                        ? PRODUCTBYSLUG.manufacturerAddress
                        : ""}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Manufacturer Contact Number
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null
                        ? PRODUCTBYSLUG.manufacturerPhone
                        : ""}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 pl-md-5">
              <div className="card border-0 ">
                <ul className="list-group list-group-flush border-0 w-100">
                  <li className="list-group-item d-flex p-0 border-top-max-md">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Model Number
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null ? PRODUCTBYSLUG.modelNo : ""}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Country of Origin
                    </div>
                    <div className="col-6 py-3">
                      {" "}
                      {PRODUCTBYSLUG !== null
                        ? PRODUCTBYSLUG.countryOfOrigin
                        : ""}
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      {" "}
                      Type
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null
                        ? PRODUCTBYSLUG.productCatalogue.foodType
                        : ""}
                    </div>

                    <div className="col-6 py-3">
                      <img src="assets/images/icons/green-dot.png" alt="" />
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Manufacture Date
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null
                        ? showDate(PRODUCTBYSLUG.expiryDate)
                        : ""}
                    </div>

                    <div className="col-6 py-3">
                      <img src="assets/images/icons/green-dot.png" alt="" />
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Manufacturer Email
                    </div>
                    <div className="col-6 py-3">
                      {PRODUCTBYSLUG !== null
                        ? PRODUCTBYSLUG.manufacturerEmail
                        : ""}
                    </div>

                    <div className="col-6 py-3">
                      <img src="assets/images/icons/green-dot.png" alt="" />
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Product Dimensions
                    </div>
                    <div className="col-6 py-3">
                      Length:{" "}
                      {PRODUCTBYSLUG !== null && PRODUCTBYSLUG.dimensions
                        ? PRODUCTBYSLUG.dimensions.length + " cm"
                        : ""}
                      <br />
                      Breadth:{" "}
                      {PRODUCTBYSLUG !== null && PRODUCTBYSLUG.dimensions
                        ? PRODUCTBYSLUG.dimensions.breadth + " cm"
                        : ""}
                      <br />
                      Height:{" "}
                      {PRODUCTBYSLUG !== null && PRODUCTBYSLUG.dimensions
                        ? PRODUCTBYSLUG.dimensions.height + " cm"
                        : ""}
                    </div>

                    <div className="col-6 py-3">
                      <img src="assets/images/icons/green-dot.png" alt="" />
                    </div>
                  </li>
                  <li className="list-group-item d-flex p-0">
                    <div className="bg-lighter-gray col-6 py-3 font-weight-bold">
                      Package Dimensions
                    </div>
                    <div className="col-6 py-3">
                      Length:{" "}
                      {PRODUCTBYSLUG !== null && PRODUCTBYSLUG.packageDimensions
                        ? PRODUCTBYSLUG.packageDimensions.length + " cm"
                        : ""}
                      <br />
                      Breadth:{" "}
                      {PRODUCTBYSLUG !== null && PRODUCTBYSLUG.packageDimensions
                        ? PRODUCTBYSLUG.packageDimensions.breadth + " cm"
                        : ""}
                      <br />
                      Height:{" "}
                      {PRODUCTBYSLUG !== null && PRODUCTBYSLUG.packageDimensions
                        ? PRODUCTBYSLUG.packageDimensions.height + " cm"
                        : ""}
                    </div>

                    <div className="col-6 py-3">
                      <img src="assets/images/icons/green-dot.png" alt="" />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInformation;

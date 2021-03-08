import React from 'react';

import { useSelector } from "react-redux";
import '../../style/css/custom.css';

import ShowMoreText from 'react-show-more-text';

const AdditionalInformation = () => {
  const { PRODUCTBYSLUG } = useSelector(state => state);

  // const [ifYes, setIfYes]=useState(true);
  const executeOnClick = (isExpanded) => {
    console.log(isExpanded);
  }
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

    <div className="container">
      <div className="row section pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Product Details:-</h6><br />
          <h6>Product Short Description</h6>


          <ShowMoreText
            /* Default options */
            lines={3}
            more='Show more'
            less='Show less'
            className='content-css'
            anchorClass='my-anchor-css-class'
            // onClick={executeOnClick}
            expanded={false}
            width={300}
          >
            <p>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.productCatalogue.shortDescription) : ""} </p>
          </ShowMoreText>

        </div>
      </div>
      <div className="row section pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Product Long Description</h6>

          <ShowMoreText
            /* Default options */
            lines={3}
            more='Show more'
            less='Show less'
            className='content-css'
            anchorClass='my-anchor-css-class'
            onClick={executeOnClick}
            expanded={false}
            width={300}
          >
            <p>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.productCatalogue.longDescription) : ""}</p>
          </ShowMoreText>

        </div>
      </div>
      <div className="row section pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Age Group</h6>
         {console.log("romzmxx",PRODUCTBYSLUG,(PRODUCTBYSLUG.ageGroup.minAge===0&&PRODUCTBYSLUG.ageGroup.maxAge===1))}
           {PRODUCTBYSLUG!==null?(
             <p>
               {(PRODUCTBYSLUG.ageGroup.minAge===0&&PRODUCTBYSLUG.ageGroup.maxAge===1)?"Upto 1 Years":null}
               {(PRODUCTBYSLUG.ageGroup.minAge===0&&PRODUCTBYSLUG.ageGroup.maxAge===2)?"Upto 2 Years":null}
               {(PRODUCTBYSLUG.ageGroup.minAge===3&&PRODUCTBYSLUG.ageGroup.maxAge===4)?"3-4 Years" :null}
               {(PRODUCTBYSLUG.ageGroup.minAge===5&&PRODUCTBYSLUG.ageGroup.maxAge===7)?"5-7 Years" :null}
               {(PRODUCTBYSLUG.ageGroup.minAge===8&&PRODUCTBYSLUG.ageGroup.maxAge===11)?"8-11 Years" :null}
               {(PRODUCTBYSLUG.ageGroup.minAge===12&&PRODUCTBYSLUG.ageGroup.maxAge===100)?"12 years above"  :null}

             </p>
           ):null}
        </div>
      </div>
     
   
      <div className="row section pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Manufacture Date</h6>
          <p>{PRODUCTBYSLUG !== null ? (showDate(PRODUCTBYSLUG.expiryDate)) : ""}</p>
        </div>
      </div>
      <div className="row section pb-0 px-3 px-sm-0">
        <div className="product-detail-card">
          <h6>Brand Details</h6>
          <p>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.brand.description) : ""}</p>
        </div>
      </div>
      <div className="row pb-0 pb-0 px-3 px-sm-0 pt-3">
        <div className="px-0">
          <div className="product-detail-card">
            <h6 className="mb-2">Specification</h6>
            <ul className="list-group w-100">
              <li className="list-group-item">
                <span className="text-gray">Brand</span>
                <span>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.brand.name) : ""}</span>
              </li>
              <li className="list-group-item">
                <span className="text-gray">Model Number</span>
                <span>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.modelNo) : ""}</span>
              </li>
              <li className="list-group-item">
                <span className="text-gray">Sku </span>
                <span>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.sku) : ""}</span>
              </li>
              <li className="list-group-item">
                <span className="text-gray">Type</span>
                <span>{PRODUCTBYSLUG !== null ? (PRODUCTBYSLUG.productCatalogue.foodType) : ""}</span>
              </li>

              {PRODUCTBYSLUG !== null ? (
                PRODUCTBYSLUG.selectedVariant.variant.map((varValue, index) => {
                  return (
                    <li className="list-group-item">
                      <span className="text-gray">{varValue.parentVariant.variantName}</span>
                      <span>{varValue.value}</span>
                    </li>
                  )
                })


              ) : ""}

              {/* Specification */}

              {PRODUCTBYSLUG !== null ? (
                PRODUCTBYSLUG.productCatalogue.specification.map((spe, index) => {
                  return (
                    <li key={index} className="list-group-item">
                      <span className="text-gray">{spe.name}</span>
                      <span>{spe.value}</span>
                    </li>
                  )
                })

              ) : ""}



              {/* 
                <li className="list-group-item">
                  <span className="text-gray">Minimum Age</span>
                  <span>4 years</span>
                </li>
                <li className="list-group-item">
                  <span className="text-gray">Suitable For</span>
                  <span>Indoor, Outdoor</span>
                </li> */}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdditionalInformation

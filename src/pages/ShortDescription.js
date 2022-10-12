import React, { useState } from "react";import "../style/css/plugins.css";

import "../style/css/custom.css";

import { useSelector } from "react-redux";
import ReactHtmlParser from "react-html-parser";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ThemeConsumer } from "react-bootstrap/esm/ThemeProvider";
import axiosInstance from "../Api/axios-auth";
import { Description } from "@material-ui/icons";


const ShortDescription = () => {

    const [description,setDescription] = useState("");
    const slugID = useParams();
    console.log("sulg here is this",slugID);
     
 
    const getProduct = async (slugId) => {
           const response =  await axiosInstance.post('/products/load-by-slug',slugID)
           console.log('response is in short Des =====>',response);
           const res = JSON.parse(response.data);
           console.log("res data is this",res);
           console.log("the main data is herererererere",res.data.product.productCatalogue.shortDescription
           )
           if(res.code === 200){
               const data = res.data.product.productCatalogue.shortDescription;
               setDescription(data);
           }

    };

    getProduct(slugID);
return(
    <div className="container-fluid " style = {{marginRight : "-10px"}}>
    <div className="row section pb-0 ">
    <div className="product-detail-card pr-5">
      <h6>Short Description</h6>
      <p>{}</p>
      <p>
        {" "}
        {description!== null
          ? ReactHtmlParser(description)
          : ""}
      </p>
     
    </div>
  </div>
  </div>
)   
}

export default ShortDescription;
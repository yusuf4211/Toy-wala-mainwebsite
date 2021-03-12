import React,{useEffect,useState} from 'react';
import '../../style/css/custom.css';
import '../../style/css/plugins.css'

import ReactImageVideoLightbox from './index.js';
const ImageGallery = ({product,youtube}) => {
  const [show, setShow] = React.useState(true)
  const[data,setdata]=useState([])
console.log("Dd",product)
  useEffect(()=>{
      if(product!==undefined)
      {
        if(product.length===1)
        {
          console.log("yoruru",youtube)
          if(youtube!==""&&youtube!==null)
          {
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
             
              { url: youtube, type: 'video', altTag: 'some other video' }
          ]) 
          }
          else{
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' }          ]) 
          }
        
        }
        if(product.length===2)
        {
          if(youtube!==""&&youtube!==null)
          {
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: youtube, type: 'video', altTag: 'some other video' }
          ])
          }
          else{
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
          ])
          }
        }
        if(product.length===3){
          if(youtube!==""&&youtube!==null)
          {
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: product[2].url, type: 'photo', altTag: 'some other image' },
              { url: youtube, type: 'video', altTag: 'some other video' }
          ])
          }
          else{
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: product[2].url, type: 'photo', altTag: 'some other image' },
          ])
          }
       
        }
        if(product.length===4)
        {
          if(youtube!==""&&youtube!==null)
          {
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: product[2].url, type: 'photo', altTag: 'some other image' },
              { url: product[3].url, type: 'photo', altTag: 'some other image' },
  
              { url: youtube, type: 'video', altTag: 'some other video' }
          ])
          }
          else{
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: product[2].url, type: 'photo', altTag: 'some other image' },
              { url: product[3].url, type: 'photo', altTag: 'some other image' },
  
          ])
          }
        
        }
        if(product.length===5)
        {
          if(youtube!==""&&youtube!==null)
          {
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: product[2].url, type: 'photo', altTag: 'some other image' },
              { url: product[3].url, type: 'photo', altTag: 'some other image' },
  
              { url: product[4].url, type: 'photo', altTag: 'some other image' },
  
              { url: youtube, type: 'video', altTag: 'some other video' }
          ])
          }
          else{
            setdata([
              { url: product[0].url, type: 'photo', altTag: 'some image' },
              { url: product[1].url, type: 'photo', altTag: 'some video' },
              { url: product[2].url, type: 'photo', altTag: 'some other image' },
              { url: product[3].url, type: 'photo', altTag: 'some other image' },
  
              { url: product[4].url, type: 'photo', altTag: 'some other image' },
  
          ])
          }
         
        }
     
      setShow(true)
      }

              // setShow(true)
            
            


 
  },[product,youtube])
   
    return (
       
     <>
      {show===true?(<div 
      style={{height:window.innerWidth<=1000?"50vh":"67.5vh"}}  
       className="col-lg-5 pt-3 product-simple-top">
      <div >
      <ReactImageVideoLightbox
        data={data}
        startIndex={0}
        // showResourceCount={true}
        // onCloseCallback={this.callbackFunction} 
        />


          
        



                 </div>




      </div>)
      :null}
      </>
    )
}

export default ImageGallery

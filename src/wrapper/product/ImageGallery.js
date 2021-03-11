import React,{useEffect,useState} from 'react';
import '../../style/css/custom.css';
import '../../style/css/plugins.css'

import ReactImageVideoLightbox from './index.js';
const ImageGallery = ({product}) => {
  const [show, setShow] = React.useState(true)
  const[data,setdata]=useState([])
console.log("Dd",product)
  useEffect(()=>{
      if(product!==undefined)
      {
        if(product.length===1)
        {
          setdata([
            { url: product[0].url, type: 'photo', altTag: 'some image' },
           
            { url: 'https://www.youtube.com/embed/ScMzIvxBSi4', type: 'video', altTag: 'some other video' }
        ]) 
        }
        if(product.length===2)
        {
          setdata([
            { url: product[0].url, type: 'photo', altTag: 'some image' },
            { url: product[1].url, type: 'photo', altTag: 'some video' },
            { url: 'https://www.youtube.com/embed/ScMzIvxBSi4', type: 'video', altTag: 'some other video' }
        ])
        }
        if(product.length===3){
          setdata([
            { url: product[0].url, type: 'photo', altTag: 'some image' },
            { url: product[1].url, type: 'photo', altTag: 'some video' },
            { url: product[2].url, type: 'photo', altTag: 'some other image' },
            { url: 'https://www.youtube.com/embed/ScMzIvxBSi4', type: 'video', altTag: 'some other video' }
        ])
        }
        if(product.length===4)
        {
          setdata([
            { url: product[0].url, type: 'photo', altTag: 'some image' },
            { url: product[1].url, type: 'photo', altTag: 'some video' },
            { url: product[2].url, type: 'photo', altTag: 'some other image' },
            { url: product[3].url, type: 'photo', altTag: 'some other image' },

            { url: 'https://www.youtube.com/embed/ScMzIvxBSi4', type: 'video', altTag: 'some other video' }
        ])
        }
        if(product.length===5)
        {
          setdata([
            { url: product[0].url, type: 'photo', altTag: 'some image' },
            { url: product[1].url, type: 'photo', altTag: 'some video' },
            { url: product[2].url, type: 'photo', altTag: 'some other image' },
            { url: product[3].url, type: 'photo', altTag: 'some other image' },

            { url: product[4].url, type: 'photo', altTag: 'some other image' },

            { url: 'https://www.youtube.com/embed/ScMzIvxBSi4', type: 'video', altTag: 'some other video' }
        ])
        }
     
      setShow(true)
      }

              // setShow(true)
            
            


 
  },[product])
   
    return (
       
     <>
      {show===true?(<div className="col-lg-5 pt-3">
      
      <ReactImageVideoLightbox
        data={data}
        startIndex={0}
        // showResourceCount={true}
        // onCloseCallback={this.callbackFunction} 
        />


          
        



                  <div className="modal fade" id="product-item-show-modal" tabIndex={-1} role="dialog" aria-labelledby="product-item-show-modalTitle" aria-hidden="true">
                  <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
                    <div className="modal-content">
                      <div className="modal-header bg-light-primary">
                        {/* <h5 className="modal-title" id="product-item-show-modalTitle">Modal title</h5> */}
                        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                          <span className="text-warning fa" aria-hidden="true">×</span>
                        </button>
                      </div>
                      <div className="modal-body bg-light-primary">
                        <div className="img-holder">
                          <img src alt="product-img" id="product-item-show-large" className="img-fluid w-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>




      </div>)
      :null}
      </>
    )
}

export default ImageGallery

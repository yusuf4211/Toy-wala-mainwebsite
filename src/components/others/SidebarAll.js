import React,{useState, useEffect} from 'react';
import '../../style/css/custom.css';
import { createMuiTheme } from '@material-ui/core/styles';
import { ThemeProvider } from '@material-ui/styles';
import Slider from '@material-ui/core/Slider';
import {  useSelector,useDispatch } from "react-redux";
// import { useHistory } from 'react-router-dom';
// import{subcategoryslug,categoryslug} from '../../actions/homepage'
// import{loadProductbycategory,loadSubcategorybycategory, pricefilter} from '../../actions/product'

import{ loadbrand, allproduct,allpricefilter,allcategoryslug} from '../../actions/product'

const SidebarAll = () => {

  const {
    NAVDATA
    } = useSelector((state) => state);
    // eslint-disable-next-line
    const dispatch=useDispatch()
    const [value, setValue] = React.useState([0, 10000]);
    const[active,setActive]=useState(null)
    // const[activesub,setActivesub]=useState(null)
 
    const handleChange = (event, newValue) => {
     setValue(newValue);
     dispatch(
       allpricefilter(
         newValue[0],
        newValue[1]
       )
     );
   };
   useEffect(()=>{
    dispatch(loadbrand())
   },[dispatch])
   function valuetext(value) {
     return `${value}°C`;
   }
    // const[activebrand,setActivebrand]=useState(null)
    const muiTheme = createMuiTheme({
     overrides: {
       MuiSlider: {
         thumb: {
           color: '#D94645',
         },
         track: {
           color: '#D94645',
         },
         rail: {
           color: '#D94645',
         },
       },
     },
   });
 

    return (
      <div className="col-xxxl-2 col-xl-2">
      <aside className="collapse sidebar-filter" id="sidebar-filter">
        <div className="sidebar-filter-content">
          <div className="d-flex alig-tems-center justify-content-between sidebar-filter-header">
            <div className="h5">
              Filter
            </div>
            <div>
              <button className="close text-warning" type="button" data-toggle="collapse" data-target="#sidebar-filter" aria-expanded="false" aria-controls="sidebar-filter">
                <span className="ti-close" />
              </button>
            </div>
          </div>
          <div className="sidebar-filter-body">





          <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">CATEGORY</p>
              <div className="customscroll">
              {/* <div  className="card overflowscroll"> */}

                {/* <ul className="list-group list-group-primary list-group-flush"> */}
                {NAVDATA && NAVDATA.length > 0
                              ? NAVDATA.map((value, index) => {
                                return (
                                  <>
                                {/* {active===value.name?( 
                                  <li onClick={()=>{
                                  setActive(null)
                                  dispatch(allcategoryslug(null))
                                  dispatch(allproduct())
                                
                                  }}
                                   style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active ">{value.name}
                                   </li>)
                                   :
                                   ( <li  onClick={()=>{
                                    setActive(value.name)
                                    dispatch(allcategoryslug(value.slug))
                                    dispatch(allproduct())
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}</li>
                                    )} 
              */}






                        <div key={index} className="custom-control custom-checkbox mb-3">
                        {active===value.name?(
                            <>
                                <input type="checkbox"
                                  className="custom-checkbox-input cursorPointer"
                                  id={index} 
                                  value={active}
                                  checked={active===value.name}
                                  onClick={()=>{
                                              setActive(null)
                                              dispatch(allcategoryslug(null))
                                              dispatch(allproduct())
                                            
                                              }}
                                
                                />
                                <label className="custom-checkbox-label cursorPointer" htmlFor={index}>{value.name}</label>
                                </>
                        ) :
                        (
                          <>
                                <input type="checkbox"
                                  className="custom-checkbox-input cursorPointer"
                                  id={index} 
                                  value={active}
                                  checked={active===value.name}
                                  onClick={()=>{
                                                setActive(value.name)
                                                dispatch(allcategoryslug(value.slug))
                                                dispatch(allproduct())
                                              
                                                }} 
                                
                                />
                                <label className="custom-checkbox-label cursorPointer" htmlFor={index}>{value.name}</label>
                                </>
                        )}



                              </div>





                  </>
                                );
                              })
                              : null}
                  
                {/* </ul> */}
              {/* </div> */}
              </div>
            </div>




{/* 
            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">CATEGORY</p>
              <div className="customscroll">
              <div  className="card overflowscroll">

                <ul className="list-group list-group-primary list-group-flush">
                {NAVDATA && NAVDATA.length > 0
                              ? NAVDATA.map((value, index) => {
                                return (
                                  <>
                                {active===value.name?( <li onClick={()=>{
                                  setActive(null)
                                  dispatch(allcategoryslug(null))
                                  dispatch(allproduct())
                                
                                  }}  style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active ">{value.name}</li>):( <li  onClick={()=>{
                                    setActive(value.name)
                                    dispatch(allcategoryslug(value.slug))
                                    dispatch(allproduct())
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}</li>)} 
             
                  </>
                                );
                              })
                              : null}
                  
                </ul>
              </div>
              </div>
            </div> */}




              {/* Price filter */}







            <div className="pt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Price range</p>
             





             
              <ThemeProvider theme={muiTheme}>
                <Slider
                  value={value}
                  onChange={handleChange}
                  aria-labelledby='range-slider'
                  // style={{ width: 120, marginRight: 20, marginLeft: 7 }}
                  className='sliderWrapper'
                  getAriaValueText={valuetext}
                  step={10}
                  min={0}
                  max={10000}
                />
              </ThemeProvider>
              <div className='row mr-10'>
                <div className='col col-sm-6 col-md-6 col-lg-6  filter-input-price'>
                  <input
                    type='number'
                    className='price_filter_data'
                    placeholder='Min'
                    style={{width:'5em'}}
                    disabled
                    min='1'
                    max='10,000,000'
                    value={`${value[0]}`}
                  
                    required
                  />
                </div>
                <div className='col col-sm-6 col-md-6 col-lg-6  '>
                  <input
                    type='number'
                    style={{width:'5em'}}
                    className='price_filter p-0'
                    placeholder='Max'
                    min='1'
                    disabled
                    max='10,000,000'
                    value={`${value[1]}`}
                
                    required
                  />
                </div>
              </div>
             










             
            </div>















          </div>
        </div>
      </aside>
    </div>
    )
}

export default SidebarAll;

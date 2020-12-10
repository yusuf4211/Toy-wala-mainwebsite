import React, { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import '../../style/others.scss';


const ArrivalSlider = (props) => {
    const{newArrivalSlider} = props;
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex, e) => {
        setIndex(selectedIndex);
    };
   
    return (

        <div className="arrival-slider">
                <Carousel activeIndex={index} onSelect={handleSelect}>
                        {
                            newArrivalSlider && newArrivalSlider.length>0 && newArrivalSlider.map(arrivalSlider => {
                                return(
                                  <Carousel.Item>
                                     <div className="row">       
                                        <div className="col-md-6 " md='auto'>
                                             <p>{arrivalSlider.title}</p>
                                       </div>
                                       <div className="col-md-6 p-5">
                                            <div className='imageCenter'>
                                                <img
                                                    className="img-fluid"
                                                    src={arrivalSlider.image}
                                                    alt="First slide"
                                                />
                                            </div>
                                      </div>
                                    </div>
                                    </Carousel.Item>                                     
                                )
                            })
                        }      
                          </Carousel>
                           </div>
                            )
                        }

export default ArrivalSlider

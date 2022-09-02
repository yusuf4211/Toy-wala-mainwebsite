import React from 'react'
import '../../style/others.scss';
import { Link } from 'react-router-dom';


const ArrivalCard = (props) => {
    const {arrivalcard} = props;
    
    return (
        <div className="arrival">
            <div className="container">
                <div className="row">
                    {
                        arrivalcard && arrivalcard.length>0 && arrivalcard.map(arrival =>{
                           return(
                            <div className="col-lg-3 col-md-3 col-sm-4 col-12">
                            <div className="card">
                                <Link to="/product-details">
                                    <img src={arrival.image} className="img-fluid" alt="collection-card" />
                                </Link>
                                <h6>{arrival.title}</h6>
                                <span>{arrival.description}</span>
                            </div>
                        </div>
                             )
                        })
                    }
                   

                </div>
            </div>
        </div>
    )
}

export default ArrivalCard

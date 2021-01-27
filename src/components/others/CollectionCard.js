import React from 'react';
import '../../style/others.scss';


const CollectionCard = (props) => {
    const {collectionCard} = props;

    return (
        <div className="collection">
            <div className="container">

                <div className="row">
                    {
                        collectionCard  && collectionCard.length>0 && collectionCard.map(collection =>{
                            return(
                                <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                                <div className="card">
                                   <img src={collection.image} className="img-fluid" alt="collection-card" />
                                   <h2 className="headingTextWrapper">{collection.title}</h2>
                               </div>
                          </div>
                            )
                        })
                    }
                        {/* {
                            dailyData.map(data=>
                     <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                         <div className="card">
                            <img src="/assets/images/Group 187.png" className="img-fluid" alt="collection-card" />
                            <h2 className="headingTextWrapper">{data && 'content' in data && 'name' in data[0].content && data.content.length>0 && data[0].content.name}</h2>
                        </div>
                   </div>
                    )
                        } */}
                    

                    {/* <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                        <div className="card">
                            <img src="/assets/images/Group 188.png" className="img-fluid" alt="collection-card" />
                            <h2>Women Western Wear</h2>
                        </div>
                    </div>

                    <div className="col-lg-4 col-md-4 col-sm-4 col-12">
                        <div className="card">
                            <img src="/assets/images/Group 189.png" className="img-fluid" alt="collection-card" />
                            <h2>Home Decor</h2>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default CollectionCard

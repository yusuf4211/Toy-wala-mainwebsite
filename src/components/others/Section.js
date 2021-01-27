import React from 'react'
import '../../style/others.scss';


const Section = ({ title, sectionWrap, sectionClassName }) => {
    return (
        <section className="section-wrap">
            <h4>{title}</h4>
            <div className={sectionClassName ? 'p-0' + sectionClassName : 'container p-0'}>
                {sectionWrap}
            </div>
        </section>
    )
}

export default Section

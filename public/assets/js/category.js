
$(document).ready(function() { 

  /*  TODO: SLICK SLIDER for categories after header
        @version 1.0.0
        @author [Prawesh Kumar] */
        $('.categories-product-carousel').slick({
            dots: false,
            arrows: true,
            prevArrow:"<span class='sprite-icon icon-arrow-left w-40p'></span>",
            nextArrow:"<span class='sprite-icon icon-arrow-right w-40p'></span>",
            infinite:false, 
            // variableWidth: true,
            autoplay: false,
            autoplaySpeed: 2000,
            slidesToScroll: 5,
            slidesToShow: 8,
            responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToScroll: 6,
                    slidesToShow: 6
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToScroll: 5,
                    slidesToShow: 5
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToScroll: 4,
                    slidesToShow: 4
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToScroll: 2,
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 350,
                settings: {
                    slidesToScroll: 1,
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 300,
                settings: {
                    slidesToScroll: 1,
                    slidesToShow: 1
                }
            }
            ]
        });
    
       
    })
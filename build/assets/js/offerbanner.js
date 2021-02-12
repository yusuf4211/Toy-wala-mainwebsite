$(document).ready(function() { 


    /*  TODO: SLICK SLIDER for product-items-carousel
           @version 1.0.0
           @author [Prawesh Kumar] */
           $('.home-offer-banner-carousel').slick({
               dots: true,
               arrows: false,
               prevArrow:"<span class='sprite-icon icon-arrow-left w-40p'></span>",
               nextArrow:"<span class='sprite-icon icon-arrow-right w-40p'></span>",
               slidesToShow: 2,
               infinite: true,
               slidesToScroll: 1, 
               autoplay: true,
               autoplaySpeed: 2000,
               responsive: [
               {
                   breakpoint: 1024,
                   settings: {
                       slidesToShow: 2
                   }
               },
               {
                   breakpoint: 992,
                   settings: {
                       slidesToShow: 2
                   }
               },
               {
                   breakpoint: 768,
                   settings: {
                       slidesToShow: 2
                   }
               },
               {
                   breakpoint: 576,
                   settings: {
                       slidesToShow: 1
                   }
               },
               {
                   breakpoint: 450,
                   settings: {
                       slidesToShow: 1
                   }
               },
               {
                   breakpoint: 300,
                   settings: {
                       slidesToShow: 1
                   }
               }
               ]
           });
       
   })
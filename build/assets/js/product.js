$(document).ready(function() { 
    $(function () {
        $("#product-item-view").find("img").attr("src", $($(".product-item-images .slick-slide").find( "img" )).attr("src"));

    })
    // $(window).on("load", function () {
    //     alert("hello")
    //     $("#product-item-view").find("img").attr("src", $($(".product-item-images .slick-slide").find( "img" )).attr("src"));

    //   });
      $('.product-item-view').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        fade: true,
        asNavFor: '.product-item-images'
        });
     $(".product-item-view button").on("click", function () {
        $("#product-item-show-modal").find("img").attr("src", $($(".product-item-images .slick-current").find( "img" )).attr("src"));
        // $("#product-item-show-modalTitle").text($("#product-name").text());
      });  
        $('.product-item-images').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        // asNavFor: '.product-item-view',
        dots: false,
        focusOnSelect: true
        });
      
        $(".product-item-images .slick-slide").on("click", function () {
            $("#product-item-view").find("img").attr("src", $($(this).find( "img" )).attr("src"));
          });
          

})
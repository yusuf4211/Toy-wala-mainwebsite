
$(document).ready(function() { 
   
     
        
        
      /*  TODO: toggle signup tab
        @version 1.0.0
        @author [Prawesh Kumar] */
        $('.login-signup-tab-open').on('click', function (e) {
            // $($(this).attr("data-href") + "-tab").tab('show');
            $("#pills-tab .nav-link").removeClass('active');
            $("#pills-tabContent .tab-pane").removeClass('active');
            $("#pills-tabContent .tab-pane").removeClass('show');
            $($(this).attr("data-href") + "-tab").addClass('active');        
            $($(this).attr("data-href")).addClass('active');        
            $($(this).attr("data-href")).addClass('show');
        })
        // $('.signup-tab-open').on('click', function (e) {
        //     $($(this).attr("data-href") + "-tab").tab('show');
        // })
        $('.digit-group').find('input').each(function() {
            $(this).attr('maxlength', 1);
            $(this).on('keyup', function(e) {
                var parent = $($(this).parent());
            
                if(e.keyCode === 8 || e.keyCode === 37) {
                    var prev = parent.find('input#' + $(this).data('previous'));
                
                    if(prev.length) {
                        $(prev).select();
                    }
                } else if((e.keyCode >= 48 && e.keyCode <= 57) || (e.keyCode >= 65 && e.keyCode <= 90) || (e.keyCode >= 96 && e.keyCode <= 105) || e.keyCode === 39) {
                    var next = parent.find('input#' + $(this).data('next'));
                
                    if(next.length) {
                        $(next).select();
                    } else {
                        if(parent.data('autosubmit')) {
                            parent.submit();
                        }
                    }
                }
            });
        });
       /*  TODO: toggle btn for LOgin with OTP
        @version 1.0.0
        @author [Prawesh Kumar] */
        $('.remove-active').on('click', function () {
            $(this).removeClass("active");
            setTimeout(function(){$(".remove-active").removeClass("active");}, 1000)
        });
          /*  TODO: fixed header top on scroll down
        @version 1.0.0
        @author [Prawesh Kumar] */
        $(window).on("scroll", function () {
            var lastScrollTop = '';
            function stickyMenu() {
                var st = $(window).scrollTop();  
                var mainMenuBottom = $('#top-header');
                if ($(window).scrollTop() > 10) {
                    if (st > lastScrollTop) {
                        //to hide sticky menu on scroll down addClass replace to removeclass
                        mainMenuBottom.addClass("sticky-start");
                    } else {
                        // active sticky menu on scroll up
                        mainMenuBottom.removeClass("sticky-start");
                    }
        
                }else {
                    mainMenuBottom.removeClass("sticky-start");
                }
                if ($(window).scrollTop() > 100) {
                    if (st > lastScrollTop) {
                        //to hide sticky menu on scroll down addClass replace to removeclass
                        mainMenuBottom.addClass("shadow sticky-on");
                        // $('#scroll-to-top').removeClass("hide");
                    } else {
                        // active sticky menu on scroll up
                        mainMenuBottom.removeClass("shadow sticky-on");
                        // $('#scroll-to-top').addClass("hide");
                    }
        
                } else {
                    mainMenuBottom.removeClass("shadow sticky-on");
                    // $('#scroll-to-top').addClass("hide");
                }
        
                lastScrollTop = st;
            }
            stickyMenu();
        
            });   
        // $(function () {
        //     document.getElementsByClassName("page-wrapper")[0].style = "padding-top:" + document.getElementsByTagName("header")[0].offsetHeight + "px;margin-bottom:" + (document.getElementsByTagName("footer")[0].offsetHeight - 0) + "px"
        //     })
        $(function () {
            $('.reset-password').on('click',function(){
                $($(this).attr('data-target')).removeClass("d-none");
                $($(this).attr('data-target-dismis')).addClass("d-none");
            });
            $('.reset-password-dismiss').on('click',function(){
              $($(this).attr('data-target')).removeClass("d-none");
              $($(this).attr('data-target-dismis')).addClass("d-none");
            });
        });
      })


     
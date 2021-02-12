$(document).ready(function() { 

  /*  TODO: edit personal detail jequery
        @version 1.0.0
        @author [Prawesh Kumar] */
        $(function () {
            $('.edit-details').on('click',function(){
                var $qty=$(this).closest('.inputs').find('.form-control');
                $qty.prop("disabled", false);
                $(this).css("display", "none");
                $(this).closest(".inputs").find(".save-details").css("display", "block");
                $(this).closest(".inputs").find(".personal-details").removeClass("disabled");
            });
            $('.save-details').on('click',function(){
                var $qty=$(this).closest('.inputs').find('.form-control');
                $qty.prop("disabled", true);
                $(this).css("display", "none");
                $(this).closest(".inputs").find(".save-details").css("display", "none");
                $(this).closest(".inputs").find(".edit-details").css("display", "block");
            });
            var $qty=$('.inputs.disabled-true').find('.form-control');
            $qty.prop("disabled", true);
            $(".edit-details").css("display", "none");
            $(".disabled-true .save-details").css("display", "none");
            $(".disabled-true .edit-details").css("display", "block");
            $(".disabled-true .cancel").css("display", "none");
        });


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
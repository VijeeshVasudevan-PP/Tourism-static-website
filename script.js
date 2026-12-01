$(document).read(function(){
    $('#signUp').validation({

        rules:{
            fullName:{

                required:true,
                minlength:3
            }
        }


    })
})
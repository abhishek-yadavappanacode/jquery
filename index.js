$(document).ready(function(){

    $("title").text('jquery');

isToggled=false
    $("#btn-1").click(function(){
        if(isToggled){
            $("#title-tag").text('Hello guest');
        }
        else{
            $('#title-tag').text("bye guest")
        }
        isToggled=!isToggled
    })

    $("#title-tag").css("color","red")


    $("#title-tag").css({
        color:"green",
        fontSize:"50px"
    })
    $("body").append('<h2><b>This is the end<b></h2>').append
    $("#title-tag").slideToggle(3000);

});


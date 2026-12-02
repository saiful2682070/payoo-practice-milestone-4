document.getElementById("login_btn").addEventListener("click", function(){
    const mobileNumber = document.getElementById("user_mobile")
    const password = document.getElementById("user_pin")
    const userMobileNumber = mobileNumber.value;
    const userPassword = password.value;
    const userMobileNumberData = "01799989652"
    const userPasswordData = "2682"

    if(userMobileNumber == userMobileNumberData && userPassword == userPasswordData){
        alert("Loging Successfully")
        window.location.assign("/home.html");
    }
    else{
        alert("Mobile number or Password is incorrect")
    }
})
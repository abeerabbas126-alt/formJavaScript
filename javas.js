function abeer() {
    var name = document.getElementById("username").value
    var phone = document.getElementById("phone").value
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value
    var name_error = document.getElementById("name_error")
    var phone_error = document.getElementById("phone_error")
    var email_error = document.getElementById("email_error")
    var password_error = document.getElementById("password_error")
    var text = "";

    if (name.length < 3) {
        text = "please enter a valid name"
        name_error.innerHTML = text
        return false
    
    }else if (email.indexOf("@gmail.com") == -1) {
        text = "please enter a valid mail"
        email_error.innerHTML = text
        return false
    }
    else if (isNaN(phone) || phone.length != 11) {
        text = "please enter a valid phone"
        phone_error.innerHTML = text
        return false
    }else if (password.length < 8) { 
        text = "please enter a valid password"
        password_error.innerHTML = text
        return false
    }else{
        alert("welcom")
    }
}
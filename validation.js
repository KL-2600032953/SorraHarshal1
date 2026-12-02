function validateForm(){
    //Get input values
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    
    //reset prevoius massages
    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let Valid = true;

    //Username validation
    let userPattern= /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML="The Username must start with an Alphabet and have minimum 8 characters long";

        valid = false;

    }

    let passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%&*])[A-Za-z0-9@#$%&*]{8,}$/;

    if(!passPattern.test(password)){
        document.getElementById("passError").innerHTML="The Password must contain at least one uppercase, one lowercase and one special character in it";
        valid = false;
    }
    //Email Validation
    let emailPattern = /^[A-Za-z0-9][A-Za-z0-9._+-]*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*\.[A-Za-z]{2,}$/;
    if(!emailPattern.test(email)){
        document.getElementById("emailError").innerHTML="Please enter a valid email address";
        valid = false;
    }
    //FINAL RESULT
    if(valid){
        document.getElementById("result").innerHTML="Registration Successful!";
        document.getElementById("rsult").className ="Success";

    }function validateForm(){
    //Get input values
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    
    //reset prevoius massages
    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let Valid = true;

    //Username validation
    let userPattern= /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML="The Username must start with an Alphabet and have minimum 8 characters long";

        valid = false;

    }

    let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

}


}
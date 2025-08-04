function validate(form) {
    let email = document.getElementById("email").value;
   let password=document.getElementById("password").value;
   let age = document.getElementById("age").value;
   let msgBox = document.getElementById("msgBox");

    if (email === "") {
       message= ('Email must be filled out');
        msgBox.style.color = "red";
        return false;
    }

  else if (password==="") {
      message=('Password must be filled out');
        msgBox.style.color = "red";
        return false;
    }
    else if (age === "") {
        message = ('Age must be filled out');
        msgBox.style.color = "red";
        return false;
    }
    else{
        message = ('Login successful');
        msgBox.style.color = "green";
    }
    msgBox.innerHTML = message;
    // Additional validation can be added here
    return true;
}
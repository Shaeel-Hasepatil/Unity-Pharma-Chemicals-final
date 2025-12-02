function validateform() {
    let name = document.getElementById("Fullname").value;
    let email = document.getElementById("mail").value;
    let company = document.getElementById("Company").value;
    let number = document.getElementById("number").value;
    let Message = document.getElementById("Message").value;
    let result = document.getElementById("result");
    if(name.trim() === "") {
        result.style.color = "red";
        result.textContent = "*Name cannot be empty"
        return false;
    }

        if(!email.includes("@")) {
        result.style.color = "red";
        result.textContent = "*Invalid Email"
        return false;
    }

        if(company.trim() === "") {
        result.style.color = "red";
        result.textContent = "*Company name cannot be empty"
        return false;
    }

        if(number.trim() === "" || isNaN(number)) {
        result.style.color = "red";
        result.textContent = "Invalid Number"    
        return false;
    }
        if(Message.trim() === "") {
        result.style.color = "red";
        result.textContent = "*Message cannot be empty"
        return false;
    }

        result.style.color = "green";
        result.textContent = "Form submitted succesfully!"
        document.getElementById("myform").reset();
        return false;
}
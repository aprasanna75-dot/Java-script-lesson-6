function validate(e) {
    e.preventDefault();

    const email = document.ElementById("email").value;
    const pass = document.ElementById("password").value;
    const age = document.ElementById("age").value;
    const msgBox = document.ElementById('message');

    let message = ' ';

    if (email==='') {
        message = 'Please enter an email.';
        msgBox.style.color  = 'red';
    } else if(pass === ''){
         message = 'Password must be atleat 8 characters.';
        msgBox.style.color  = 'red';
    }else if(pass === ''){
         message = 'Age must be between 12 to 50.';
        msgBox.style.color  = 'red';
}
    else{
         message = 'Login successful!';
        msgBox.style.color  = 'green';
    }
    msgBox.innerText = message;
}
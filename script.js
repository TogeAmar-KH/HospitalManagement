const signupform=document.getElementById("signup-form");

const users=JSON.parse(localStorage.getItem("users"));
console.log(users);


if(signupform){
    signupform.addEventListener("submit",function(e){
        e.preventDefault();

        const firstname=document.getElementById("first_name");
        const lastname=document.getElementById("last_name");
        const fullname=firstname.value+" "+lastname.value;
        const email=document.getElementById("email").value.trim();
        const password=document.getElementById("password").value.trim();

        let users=JSON.parse(localStorage.getItem("users"))||[];

        const userexist=users.some(user=>user.email===email);

        if(userexist){
            alert("User already exists! Try logging in.");
            return;
        }

        users.push({fullname,email,password});

        localStorage.setItem("users",JSON.stringify(users));

        alert(" signup is done you can now login");

        window.location.href="signin.html";
    });
}

const signinform=document.getElementById("signin-form");

if(signinform){
    signinform.addEventListener("submit",function(e){
        e.preventDefault();

        const email=document.getElementById("email").value.trim();
        const password=document.getElementById("password").value.trim();
        let users=JSON.parse(localStorage.getItem("users"))||[];
        console.log(email);
        const userexist=users.some(user=>user.email===email);
        if(!userexist){
            alert(email+" is not registered,do signup");
            return;
        }
        const auth=users.some(user=>user.email===email && user.password===password);

        if(!auth){
            alert(email+"check the password");
            return;
        }
        const userAccount = users.find(user => user.email === email);
        localStorage.setItem("currentuser",userAccount.fullname);

        alert("login successfull");

        window.location.href="patient-interface.html";

    });
}



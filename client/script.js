function register() {
    let name = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    let msg = document.getElementById("msg");

    if (name === "" || email === "" || mobile === "" || password === "") {
        msg.innerText = "Please fill all fields";
        msg.style.color = "red";
        return;
    }

    if (role === "") {
        msg.innerText = "Please select role";
        msg.style.color = "red";
        return;
    }

    let user = { name, email, mobile, password, role };

    localStorage.setItem(email, JSON.stringify(user));

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
    window.location.href = "index.html";
}


function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let msg = document.getElementById("loginMsg");

    let user = JSON.parse(localStorage.getItem(email));

    if (!user) {
        msg.innerText = "User not found";
        msg.style.color = "red";
        return;
    }

    if (user.password === password) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "home.html";
    } else {
        msg.innerText = "Wrong password";
        msg.style.color = "red";
    }
}


window.onload = function () {
    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (user && document.getElementById("welcomeText")) {
        document.getElementById("welcomeText").innerText =
            "Hello " + user.name;

        document.getElementById("roleText").innerText =
            "Role: " + user.role;
    }
};

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
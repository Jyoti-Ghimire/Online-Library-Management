let defaultAccounts = [ 
    { username: "demo", password: "demo", borrowedbooks: 0 },
    { username: "admin", password: "admin",borrowedbooks: 0 },
]

if ( !JSON.parse(localStorage.getItem("accounts"))){
    localStorage.setItem("accounts", JSON.stringify(defaultAccounts));
}

let accounts =JSON.parse(localStorage.getItem("accounts"));
function checkLogin(){
    const username = document.getElementById("LoginUsername").value;
    const password = document.getElementById("LoginPassword").value;
    
    for (let index = 0; index < accounts.length; index++) {
        const userAccount = accounts[index];
        if (userAccount.username === username && userAccount.password === password){
            if (username === "admin" && password==="admin"){
                window.location.href="admindashboard.html";
                return;
            }
            window.location.href = "userdashboard.html";
            localStorage.setItem("loggedInAs", userAccount.username);
            return;
        }
        
        if (index == (accounts.length)-1){
            if (userAccount.username === username && userAccount.password != password){
                document.getElementById("LoginPassword").classList.add('animation-shake');
                document.getElementById("LoginPassword").classList.add('border-danger');
                return;
            }

            if (userAccount.username != username && userAccount.password === password){
                document.getElementById("LoginUsername").classList.add('animation-shake');
                document.getElementById("LoginUsername").classList.add('border-danger');
                return;
            }


            if (userAccount.username != username && userAccount.password != password){
                document.getElementById("LoginUsername").classList.add('animation-shake');
                document.getElementById("LoginUsername").classList.add('border-danger');
                document.getElementById("LoginPassword").classList.add('animation-shake');
                document.getElementById("LoginPassword").classList.add('border-danger');
                return;
            } 
        }
    }
}

function CreateAccount(){
    const userName = document.getElementById("NewUserUsername").value;
    const password = document.getElementById("NewUserPassword").value; 

    if (!userName || !password){
        alert("Enter a username and password.");
        return;
    }
    defaultAccounts.push({ username: userName, password: password, borrowedbook: 0 });
    localStorage.setItem("accounts", JSON.stringify(defaultAccounts));
    window.location.href="login.html"
    alert("Account Created Successfully");
}

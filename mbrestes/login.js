let users = [
  { fullName: "Keira",
     age: 19,
      email: "atetekeirakotaniro",
       password: "pass789" 
      },

  { fullName: "Makafui",
   age: 25,
    email: "makafui",
     password: "pass123"
},
];


function login(Inputemail, Inputpassword) {
  let internalpassword = users[0].password;
  if (Inputpassword === internalpassword) {
    console.log("Login successful!");
  } else {
    console.log("Login failed. Incorrect password.");
  }
}
//testing
login("atetekeirakotaniro", "pass789"); 

function showCredentials(email) {
  let user = users.find(u => u.email === email);
  if (user) {
    console.log(`Full Name: ${user.fullName}\nAge: ${user.age}\nEmail: ${user.email}\nPassword: ${user.password}`);
  }
}

showCredentials("atetekeirakotaniro");

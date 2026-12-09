const users = [
  {
    id: 1,
    email: "john@gmail.com",
    password: "john123",
    isActive: true,
  },
  {
    id: 2,
    email: "mary@gmail.com",
    password: "mary456",
    isActive: false,
  },
  {
    id: 3,
    email: "peter@gmail.com",
    password: "peter789",
    isActive: true,
  },
];


const loginDetails = {
  email: "mary1@gmail.com",
  password: "mary456",
};


const loginUser = (users, loginDetails) =>{
    //loop through the array by the login email
    //let existingUser = users.find(user => loginDetails.email === user.email )
    let existingUser;
      for(let i = 0; i < users.length; i++){
      if(loginDetails.email === users[i].email){
        console.log("Account exists")
        existingUser = users[i]
      }
    }

    // check if user exist (true/false)
    if(!existingUser){
      let res = "Email doesn't match an existing account"
      console.log(res)
      return res
    }

    if(loginDetails.password !== existingUser.password){
      let res = "incorrect password"
      console.log(res);
      return res;
    }
}

loginUser(users, loginDetails)
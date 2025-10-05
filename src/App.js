import React, { useState } from "react";
import "./App.css"
import {v4 as uuid} from "uuid";

const App = () => {
  const [users, setUsers] = useState([]);
  
  //edit

  const [buttonState, setButtonState] = useState("add");
  const [userInfo, setUserInfo] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
  });
  const handleChange =(e)=>{
    const {name, value} = e.target;
    setUserInfo((currInfo)=>{
      return{
        ...currInfo,
        [name]:value,
      };
    });
    console.log(e);
  };
  const addData=()=>{

    setUsers((currUsers)=> [...currUsers, userInfo]);
    setUserInfo({
      id:uuid(),
      name:"",
      age:"",
      email:"",
      phone:"",
    });
  };
  const deletedata= (id)=>{
    setUsers((currUsers)=>{
      return currUsers.filter((user)=>{
        return user.id !==id;
      });
    });
  };
const startEditing = (user)=>{
  setUserInfo(user);
  setButtonState("edit");
}
const cancelEditing =()=>{
 setUserInfo({
      id:uuid(),
      name:"",
      age:"",
      email:"",
      phone:"",
    });
    setButtonState("add");

}

const updateData =()=>{
  setUsers((currUsers)=>{
    return currUsers.map((user)=>{
      if(user.id === userInfo.id) {
        return userInfo;
      }
      return user;
    });
  });
  cancelEditing();
};
  return (
    <div className="container">
      <div className="form">
        {/* <label age/> */}
        <input type="text" placeholder="Enter your name" value={userInfo.name} name="name" onChange={handleChange}  />
        <br />
        <input type="number" placeholder="Enter your age"  value={userInfo.age}  name="age" onChange={handleChange} />
        <br />
        <input type="email" placeholder="Enter your email"  value={userInfo.email}  name="email" onChange={handleChange}/>
        <br />
        <input type="number" placeholder="Enter your phone number"  value={userInfo.phone}  name="phone" onChange={handleChange}  />
        <br />
        {buttonState === "add"?
        (<button onClick={addData}>ADD</button>)

        :
        (<div className="buttonContainer"><button onClick={updateData}>Update</button>
        <button onClick={cancelEditing}>Cancel</button></div>)}
        {/* <button onClick={addData}>ADD</button> */}
      </div>
      <div className="dataTable">
        <table>

        <thead>
<tr>
<th>Name</th>
<th>Age</th>
<th>Email</th>
<th>phone</th>
<th>Action</th>


</tr>
        </thead>
<tbody>
  {users.map((user,index)=>{
    return(
      <tr key={index}>
        <td>{user.name}</td>
          <td>{user.age}</td>
            <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                <button onClick={()=>startEditing(user)}>EDIT</button>
                   <button onClick={()=>deletedata(user.id)}>DELETE</button>
              </td>
        </tr>
    )
  })}
</tbody>
     </table>
      </div>
    </div>
  );
};

export default App;

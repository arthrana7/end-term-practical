import React from 'react'
import axios from 'axios'
import { useState ,useEffect } from 'react'

function Users() {
  const [users , setUsers] = useState([])

  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
      setUsers(res.data);
    })
    .catch((err)=>{
      console.log(err);
    })
  }, [])
  return (
    <>
    <div>
      <h1>Users</h1>
      {users.map((user) => (
        <div>
          <p>Username : {user.username}</p>
          <p>Email : {user.email}</p>
        </div>
      ))}
    </div>
    </>
   
  )
}

export default Users;

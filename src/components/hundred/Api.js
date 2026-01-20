/* eslint-env browser */

import React, { useState,useEffect } from 'react'


export default function Api() {
    // const testpromise =new Promise((resolve,reject)=>{
    //     const re=5+5;
    //     if (re===10){
    //         resolve("Fulfilled");
    //     }
    //     else {
    //             reject("rejected")
    //     }
    // });

    // testpromise.then(message=>{
    //     console.log(message)
    // }).catch(message=>{
    //     console.log(message)
    // })
     


  const [users, setUsers] = useState([]);     // store API data
  const [error, setError] = useState(null);   // store error

  useEffect(() => {
    const api = "https://dummyjson.com/products";

    fetch(api)
      .then(response => {
        if (!response.ok) {
          throw new Error("Error: " + response.status);
        }
        return response.json();
      })
      .then(data => {
        setUsers(data.products); // 👈 save to state
      })
      .catch(err => {
        setError(err.message);
      });
  }, []);

  return (
    <div>
      <h2>User List</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {users.map(user => (
        <div  key={user.id} className='flex gap-4'>
        <p >{user.id}</p>
        <div className='w-48 px-2 bg-slate-400 flex justify-evenly mb-2'>
             <p >{user.description}</p>
        </div>
       
        <p className='text-blue-600'>{user.title}</p>
        </div>
      ))}
    </div>
  );
}



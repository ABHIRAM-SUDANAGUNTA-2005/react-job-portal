import React from 'react'

function User(props){
  return (
    <div style={{color:'black',fontFamily:'Roboto',fontWeight:'bold'}}>
   <h1>{props.name}</h1>
    </div>
  )
}

export default User;
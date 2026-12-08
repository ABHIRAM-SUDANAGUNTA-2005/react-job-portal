import React from 'react';
function Card(props){
  return (
      <div className="card">

        <div className="top">
        <img src= {props.image} alt=""/>
          <button>Save</button>
        </div>
        <div className="center">
          <h3>{props.companyName} <span>{props.postedTime}</span></h3>

          <h2>{props.role}</h2>
          <div>
            <h4>{props.time}</h4>
            <h4>{props.level}</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{props.salary}</h3>
            <p>{props.place}</p>
          </div>

          <button>Apply Now</button>
        </div>

      </div>
  )
}
export default Card;
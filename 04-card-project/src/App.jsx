import React from 'react';
import Card from './componenets/Card';
import User from './componenets/user';

function App(){
    
const jobs = [
  {
    brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.lMlehYqlWlrzobTtzJ6fpAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    name: "Google",
    datePosted: "10 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$95/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logodownload.org/wp-content/uploads/2014/04/microsoft-logo-1.png",
    name: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Java Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/026/135/319/original/meta-social-media-symbol-logo-design-illustration-with-black-background-free-vector.jpg",
    name: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.8kKAJM8HyOYuf99oRUSNggHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    name: "Apple",
    datePosted: "1 week ago",
    post: "iOS App Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$115/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://cdn.mos.cms.futurecdn.net/6Vq8z9bYjvy7R4LebLjkwh.jpg",
    name: "Netflix",
    datePosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/024/039/095/original/nvidia-logo-transparent-free-png.png",
    name: "NVIDIA",
    datePosted: "2 weeks ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$125/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://logodownload.org/wp-content/uploads/2017/04/adobe-logo-0.png",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logos-world.net/wp-content/uploads/2020/09/Oracle-Logo-1995-Present.png",
    name: "Oracle",
    datePosted: "10 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://www.salesforce.com/news/wp-content/uploads/sites/3/2021/05/Salesforce-logo.jpg",
    name: "Salesforce",
    datePosted: "3 weeks ago",
    post: "Java Full Stack Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "Hyderabad, India"
  }
];
     console.log(jobs);              
  return (
    <diV class ="parent">
      {jobs.map(function(ele,index){
        return (
        <div key={index}>
        <Card image={ele.brandLogo} companyName={ele.name} 
        postedTime={ele.datePosted} role={ele.post} salary={ele.pay}
        place={ele.location} level={ele.tag2} time={ele.tag1}
        />
        </div>
        );
      })}
    
      <User name="abhibujji"/>
 </diV>
  );
}
export default App;

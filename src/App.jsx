import React from 'react'
import Card from './components/Card'
const App = () => 
{

  return (     
   
    <div className="cards-container">
      <Card 
      user1='Ram Bahadur'
      img ='/src/assets/abc.jpg' alt="profile img" 
      h5 ='I am Ronit Shakya,My role involves overseeing projects, ensuring efficient workflows, and maintaining strong communication within the team.' 
      />
      <Card 
      user2='Sital Kumar' 
      img ='/src/assets/dcf.jpg' 
      h5 = 'Hi, I am Suntali Kumar.My role involves solving problems, learning new technologies, and collaborating on exciting projects.'
      />
      
    </div>
  )
} 
export default App  
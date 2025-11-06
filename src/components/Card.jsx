import React from 'react'

const Card = (User) => {
  return (
    <div className='Profile-card'>
      <div className="profileimg">
        <img src={User.img}/>
      </div>

      <div className='main-content'>
        <h1>
          {User.user1}{User.user2}
          </h1>
        <p>Greetings to User</p>
        <h5>{User.h5}</h5>
      </div>

      <div className="bottom">
        <button>Follow</button>
      </div>
    </div>
  )
}

export default Card

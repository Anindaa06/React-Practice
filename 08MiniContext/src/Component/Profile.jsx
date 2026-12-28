import React from 'react';
import userContext from '../Context/UserContext';
import { useContext } from 'react';


function Profile() {

  const {user} = useContext(userContext)

  if (!user) return <div className='py-3 text-lg'>Please Login</div>

  return ( 
    <div className='py-3 text-lg'>Welcome {user.username}</div>
   );
}

export default Profile;
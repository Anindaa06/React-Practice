import React from 'react';
import { useParams } from 'react-router';

function User() {
  const {id} = useParams()
  return ( 
    <div className='flex justify-center bg-gray-600 text-3xl py-5 text-white'>User: {id}</div>
   );
}

export default User;
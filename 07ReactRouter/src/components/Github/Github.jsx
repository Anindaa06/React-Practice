import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';

function Github() {

  // const [data, setData] = useState([])
  const data = useLoaderData()

  // useEffect(() => {
  //   fetch('https://api.github.com/users/Anindaa06')
  //   .then((res) => res.json())
  //   .then(data => {
  //     setData(data)
  //     console.log(data)
  //   })
  // }, [])


  return ( 
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
      Github followers: {data.followers}
    </div>
   );
}

export default Github;

export const githubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/Anindaa06')
  return response.json()
}
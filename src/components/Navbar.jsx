import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-white py-3 shadow-2xl'>
     <div className='max-w-6xl mx-auto flex justify-between items-center'>
{/* logo creation */}
<div>
    <Link to={'/'} className='font-bold text-3xl'>
    <h1>
        <span className='text-red-500 font-serif'>S</span>hop<span className='text-red-500 font-serif'>U</span>p
    </h1>
    </Link>
</div>
     </div>
    </div>
  )
}

export default Navbar
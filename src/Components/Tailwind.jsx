import React from 'react'

function Tailwind() {
  return (
    <div>
      <p class='text-xl font-bold text-red-500'>Tailwind CSS</p>
      <div class='bg-blue-200  border-2 border-yellow-400 p-6 w-50'>Blue Background</div>
      <div class='shadow p-4 bg-white'>Default Shadow</div>
      <div class='bg-gradient-to-b from-blue-400 to-purple-600 p-3 text-white'>Gradient Background</div>
      <div class='bg-gradient-to-t from-green-500 via-orange-400 to-pink-500 p-5 shadow-2xl m-3 text-center'>Gradient with via</div>
    </div>
  )
}

export default Tailwind

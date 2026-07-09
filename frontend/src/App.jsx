import React from 'react'
import "./App.css"

function App() {
  return (

    <div className='flex justify-center items-center min-h-screen'>

      <form className='border-2 border-gray-300 p-4 w-full max-w-xs rounded-sm'>
        <h1 className='text-center font-bold text-green-400 uppercase hover:scale-105 transition duration-700 cursor-pointer p-3'>Contact form</h1>


        <div className='flex flex-col'>
          <label>Full Name : </label>
          <input type="text" placeholder='Your Name' required />
        </div>

        <div className='flex flex-col'>
          <label>Email : </label>
          <input type="email" placeholder='example@gmail.com' required />
        </div>


        <div className='flex flex-col'>
          <label>Subject : </label>
          <input type="text" placeholder='Subject' required />
        </div>


        <div className='flex flex-col'>
          <label>Message</label>
          <textarea placeholder='Your message .......' required></textarea>
        </div>


        <button className='bg-green-400 font-bold text-white p-2 relative top-2 rounded-sm hover:scale-105 transition duration-700 left-20'>Send Message</button>



      </form>

    </div>

  )
}

export default App
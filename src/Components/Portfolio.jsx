import React from 'react'

function Portfolio() {
  return (
    <div >
      <nav class='flex space-x-70 fixed bg-green-300 '>
        <p class='font-bold'>PORTFOLIO</p>
        <ul class='flex space-x-16 '>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <button>Let's Talk</button>
        </ul>
      </nav>
      <main class='bg-gradient-to-r from-yellow-400 to-teal-400 h-93 flex space-x-9'>
          <div style={{ padding: '50px 50px' }} class='w-150'>
            <button  class='bg-teal-500  rounded-full p-1 text-xs'>Available for Projects</button>
            <p class='text-xl font-bold'>Hello I'm </p>
            <h1 class='text-5xl font-bold bg-linear-to-r from-pink-500 to-olive-700 bg-clip-text text-transparent animate-pulse'>JENO JESSICA P</h1>
            <h1 class='text-4xl font-bold'>Frontend Developer</h1>
            <p class='py-3'>Transforming  Ideas into Interactive Websites</p>
            <div class='flex space-x-4 p-5'>
              <button class='bg-teal-500 rounded-full text-xs px-2'>View Projects</button>
              <button class='outline rounded hover:bg-green-400'>Contact Me</button>
            </div>
          </div>
          <div  class='flex align'>
              <div class='h-10 w-10 bg-olive-500 rounded-2xl my-10 mx-0'></div>
              <div class='h-10 w-10 bg-olive-500 rounded-2xl my-10 mx-0'></div>
              <div class='h-10 w-10 bg-olive-500 rounded-2xl my-10 mx-0'></div>
              <div class='h-10 w-10 bg-olive-500 rounded-2xl my-10 mx-0'></div>
              <div class='h-10 w-10 bg-olive-500 rounded-2xl my-10 mx-0'></div>
              <div class='h-10 w-10 bg-olive-500 rounded-2xl my-10 mx-0'></div>
              

          </div>
        </main>
        <section class='bg-gradient-to-r from-teal-100 to-yellow-100  h-80 flex justify-between space-x-15 px-9 py-20 '>
         <div class='h-25 w-45 bg-white rounded-xl'></div>
         <div class='h-25 w-45 bg-white rounded-xl'></div>
         <div>
          <h2 class='text-xl text-center text-'>Professional Background</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis veniam dolores sequi tempora, incidunt error laudantium nulla rerum dolorum dolor.</p>
         </div>
        </section>
        <section class='p-8 h-80 bg-gradient-to-r from-yellow-400 to-teal-400'>
          <h2 class='text-center text-2xl'>My Tech Skills</h2>
          <div class='flex justify-between my-9 p-6  '>
            <div class='h-20 w-20 bg-emerald-200 p-3 rounded-xl'>
              <span></span>
              <h2>HTML</h2>
            </div>
            <div class='h-20 w-20 bg-emerald-200 p-3 rounded-xl'>
              <h2>Tailwind CSS</h2>
            </div>
            <div class='h-20 w-20 bg-emerald-200 p-3 rounded-xl'>
              <h2>Bootstrap</h2>
            </div>
            <div class='h-20 w-20 bg-emerald-200 p-3 rounded-xl'>
             <h2>Javascript</h2>
            </div>
            <div class='h-20 w-20 bg-emerald-200 p-3 rounded-xl'>
              <h2>React JS</h2>
            </div>
            
            
          </div>
        </section>
        <section class='p-10 h-75 bg-gradient-to-r from-teal-100 to-yellow-100'>
          <div class='text-center'>
            <h2 class='text-xl'>Lets Create Together</h2>
          <p>Ready to start your next big project or just want to say hi? My inbox is always open</p>
          </div>
          
          <div class='m-10 flex space-x-7'>
            <div class='h-20 w-65 bg-white'></div>
            <div class='h-20 w-65 bg-white'></div>
          </div>
        </section>
        <footer class=' text-xs text-center h-16 py-9'>
          <p>2026 Jeno Jessica P All rights reserved</p>
          <p>Privacy   Terms</p>
        </footer>


        
      

    </div>
  )
}

export default Portfolio

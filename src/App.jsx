import React, { useState } from 'react'

const App = () => {
  const [color,setColor]=useState("#3498db")

  const randomColor=()=>{
    const newColor="#"+Math.floor(Math.random()* 16777215).toString(16);
    setColor(newColor)
  }

  const copyToClipboard=()=>{
    navigator.clipboard.writeText(color)
    alert(`Copied : ${color}`)
  }
  return (
    <div className='min-h-screen flex flex-col  items-center justify-center'
    style={{background:color }}
    >
      <div className='bg-white p-6 rounded-2xl shadow-xl text-center w-[300px]'>
        <h1 
        className='text-xl font-bold'
        >🎨 Random Color Generator</h1>
        <div 
        className='text-lg font-mono mb-2'
        >{color.toUpperCase()}</div>
        <button
        onClick={randomColor}
        className='bg-blue-400 hover:bg-blue-600 text-white px-4 py-2 rounded-lg w-full mb-2'
        >Generate Color</button>
        <button
        onClick={copyToClipboard}
        className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg w-full mb-2'
        >Copy Code</button>
      </div>
    </div>
  )
}

export default App

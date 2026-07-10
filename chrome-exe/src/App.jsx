import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function getResume(e) {

    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      const pdfToString = e.target.result;

      chrome.storage.local.set({ resume: { name: file.name, content: pdfToString } })
    }


    reader.readAsDataURL(file);
  }

  return (
    <>
      <div className='w-[300px] h-[300px]'>
        <h1 className='text-bold text-3xl'>Upload Resume</h1>
        <input type="file" accept='application/pdf' name='Resume' className='border-2 w-25 shadow-2xl' onChange={getResume} />
      </div>
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [atsResult, setAtsResult] = useState(null)

  useEffect(() => {
    // load any existing result when popup opens
    chrome.storage.local.get(["atsResult"], (storage) => {
      if (storage.atsResult) {
        setAtsResult(storage.atsResult)
      }
    })

    // clear the badge now that the user has opened the popup
    chrome.action.setBadgeText({ text: "" })

    // keep popup live-updated if a result arrives while it's open
    const listener = (changes, area) => {
      if (area === "local" && changes.atsResult) {
        setAtsResult(changes.atsResult.newValue)
      }
    }
    chrome.storage.onChanged.addListener(listener)

    return () => chrome.storage.onChanged.removeListener(listener)
  }, [])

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
      <div className='w-[340px] p-3'>
        <h1 className='text-bold text-2xl mb-2'>Upload Resume</h1>
        <input type="file" accept='application/pdf' name='Resume' className='border-2 w-full p-1 shadow-2xl' onChange={getResume} />

        {atsResult && (
          <div className='mt-4 border rounded-lg p-3 max-h-[400px] overflow-y-auto'>
            <div className='flex justify-between items-center mb-2'>
              <strong className='text-lg'>ATS Score</strong>
              <button
                className='text-gray-400 hover:text-black'
                onClick={() => {
                  setAtsResult(null)
                  chrome.storage.local.remove("atsResult")
                }}
              >
                ✕
              </button>
            </div>

            <div className='text-center text-3xl font-bold mb-3'>
              {atsResult.ats}
            </div>

            <div className='mb-2'>
              <div className='font-semibold text-sm mb-1'>✅ Matching Keywords</div>
              <div className='flex flex-wrap gap-1'>
                {(atsResult.matchingWords || []).map((w, i) => (
                  <span key={i} className='bg-green-100 text-green-700 rounded-full px-2 py-0.5 text-xs'>{w}</span>
                ))}
              </div>
            </div>

            <div className='mb-2'>
              <div className='font-semibold text-sm mb-1'>⚠️ Missing Keywords</div>
              <div className='flex flex-wrap gap-1'>
                {(atsResult.missingKeywords || []).map((w, i) => (
                  <span key={i} className='bg-red-100 text-red-700 rounded-full px-2 py-0.5 text-xs'>{w}</span>
                ))}
              </div>
            </div>

            <div>
              <div className='font-semibold text-sm mb-1'>💡 Suggestions</div>
              <ul className='list-disc pl-4 text-sm space-y-1'>
                {(Array.isArray(atsResult.suggestions) ? atsResult.suggestions : [atsResult.suggestions]).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default App
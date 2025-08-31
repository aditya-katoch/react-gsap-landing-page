import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'

const HeroText = () => {
  const textRef = useRef(null)

  useGSAP(()=>{
    let clutter = ""
    const splittedText = textRef.current.textContent.split("")
    splittedText.forEach(function(e){
      clutter += `<span>${e}</span>`
    })
    textRef.current.innerHTML = clutter

    gsap.from("h1 span" , {
      y: 100,
      delay: 2.15,
      opacity: 0,
      stagger: 0.1
    })

  })

  return (
    <div>
      <h1 ref={textRef} className='whitespace-nowrap font-black text-center  leading-[16.5vw] uppercase text-[20vw] font-[u8]'>Arock</h1>
    </div>
  )
}

export default HeroText
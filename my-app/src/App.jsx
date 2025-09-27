import { useState } from 'react'
import './App.css'
import Information from './Content.json'

function App() {
  console.log(Information?.name);

  return (
    <div className="Resume">
      <div className='content-row general-info'>
        <h1 className='name'>{Information?.name}</h1>
        <h3 className='title'>{Information?.experience[0].title}</h3>
        <p className='desc'>Harunrad0919@gmail.com | github.com/HarunRad0919 | linkedin.com/in/harun-radoncic</p>
      </div>
      <div className='content-row experience'>
        <h2 className='section-title'>Experience</h2>
      </div>
      <div className='content-row education'>
        <h2 className='section-title'>Education</h2>
      </div>
      <div className='content-row projects'>
        <h2 className='section-title'>Projects</h2>
      </div>
      <div className='content-row skills'>
        <h2 className='section-title'>Skills</h2>
      </div>
    </div>
  )
}

export default App

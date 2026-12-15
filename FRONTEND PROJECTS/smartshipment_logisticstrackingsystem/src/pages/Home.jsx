import React from 'react'
import NavBar from '../Component/navigation/NavBar.jsx'
import { Outlet } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className='home-section'>
        <header className='hero-section'>
            <div className='title-bar'>
                <h1>Smart shipment management</h1>
            </div>
            <NavBar/>
        </header>
        <main className='main-container'>
           <Outlet/>
        </main>
        <footer className='footer'>@vardhan babu vendi.®smartshipment_logisticstracker</footer>
    </div>
  )
}

export default Home
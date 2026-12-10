
import { Link } from 'react-router-dom'
import './NavBar.css'

const NavBar = () => {
  return (
    <div className='navbar-container'>
       <Link to='/dashboard' >Dashboard</Link>
       <Link to='/create'>create</Link>
      
    </div>
  )
}

export default NavBar
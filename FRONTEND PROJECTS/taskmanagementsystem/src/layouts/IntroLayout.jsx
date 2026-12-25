
import Footer from '../components/Footer'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

const IntroLayout = () => {
  return (
    <div className='h-screen flex flex-col '>
        <Header className="flex-1"/>
        <main className="flex-2 flex justify-center items-center rounded-2xl">
            <Outlet/>
        </main>
      <Footer className="flex-1"/>
    </div>
  )
}

export default IntroLayout
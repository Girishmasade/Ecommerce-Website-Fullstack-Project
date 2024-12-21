import './App.css'
import Footer from './components/Footer/Footer'
import Navigation from './components/Header/Navigation'
import Searchbar from './components/Searchbar'
import Router from './routers/Router'

function App() {

  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[pvw]'>
      <Navigation/>
      <Searchbar/>
      <Router/>
      <Footer/>
    </div>
  )
}

export default App

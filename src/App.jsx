import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Watchhis from './pages/Watchhis'
import Home from './pages/Home'
import Landing from './pages/Landing'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/watch-his' element={<Watchhis/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App

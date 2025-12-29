
import { Route, Routes, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import SignInPage from './pages/SignInPage'
import LogInPage from './pages/LogInPage'
import SettingPage from './pages/SettingPage'
import Profile from './pages/Profile'
import { useAuthStore } from './Store/useAuthStore'
import { useEffect } from 'react'
import {Loader} from 'lucide-react'
import {Toaster} from 'react-hot-toast'
function App() {
  const {authUser,checkAuth,isCheckingAuth} = useAuthStore();
  
  useEffect(()=>{
    checkAuth();

  },[checkAuth])
  console.log({authUser})

  if(isCheckingAuth && !authUser) return(
    <div className='flex items-center justify-center h-screen'>
      <Loader className='size-10 animate-spin'/>
    </div>
  )
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={authUser ? <Home />: <Navigate to={'/log-in'}/>} />
        <Route path='/sign-in' element={!authUser?<SignInPage />:<Navigate to={'/'} /> } />
        <Route path='/log-in'  element={!authUser?<LogInPage />:<Navigate to={'/'} /> } />
        <Route path='/settings' element={<SettingPage />} />
        <Route path='/profile' element={authUser ? <Profile />: <Navigate to={'/log-in'}/>} />
      </Routes>
      <Toaster/>
    </>
  )
}

export default App

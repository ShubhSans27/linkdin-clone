import { Home } from './pagess/Home';
import { Signup } from './pagess/Signup';
import { Login } from './pagess/Login';
import './App.css'
import {  Routes, Route } from 'react-router-dom';
import { Next } from './pagess/next';
import { PrivateRoute } from './PrivateRoute';
import { AuthProvider } from './AuthContext';
import { Dashboard } from './pagess/Dashboard';
import { Cancle } from './pagess/cancel';




function App() {


  return (
    <>
    <AuthProvider>
    <Routes>
    <Route path='/' element={<Signup />} />
    <Route path='/login' element={<Login/>} />
    <Route path='/dashboard' element={<PrivateRoute>  <Dashboard/> </PrivateRoute>} />
    <Route path='/home' element={ <PrivateRoute> <Home/> </PrivateRoute>}  />
    <Route path='/next' element={ <Next /> } />
    <Route path='/cancle' element={ <Cancle/> } />
    </Routes> 
    </AuthProvider>
    </>
  )
}

export default App

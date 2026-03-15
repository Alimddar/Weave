import AppRouter from './routes/AppRouter'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

function App() {
  return (
    <>
      <AppRouter />
      <ToastContainer position="top-right" autoClose={2400} />
    </>
  )
}

export default App

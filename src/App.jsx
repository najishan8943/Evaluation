import {BrowserRouter, Routes,Route, Navigate} from 'react-router'
import First from './Pages/First'
import FormikYupForm from './Pages/FormikYupForm'
import Second from './Pages/Second'

function App() {

  return (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<First />} />
       <Route path='/second' element={<Second />} /> 
      <Route path='/form' element={<FormikYupForm />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App

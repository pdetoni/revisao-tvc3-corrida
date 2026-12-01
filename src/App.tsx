import './App.css'
import CorredorProvider from './CorredorContext'
import Formulario from './Formulario'
import Pista from './Pista'

function App() {

  return (
    <>
      <CorredorProvider>
        <Formulario />
        <Pista />
      </CorredorProvider>
    </>
  )
}

export default App

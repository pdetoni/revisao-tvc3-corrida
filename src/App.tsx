import './App.css'
import CorredorProvider from './CorredorContext'
import Formulario from './Formulario'
import Pista from './Pista'

// Componente raiz: envolve o Formulario e a Pista com o CorredorProvider para compartilharem o Contexto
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

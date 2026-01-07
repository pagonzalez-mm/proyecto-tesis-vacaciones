import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SegundaPagina from './componentes/segundaPagina';
import TerceraPagina from './componentes/terceraPagina';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div className="App">

            <div className='contenedor-principal'>

              <div className='titulo'>
                <h1><i>BekeSantos</i></h1>
                <p><b>Achalay C.A</b></p>
                <p>j-3079487-0</p>
              </div>

              <div className='login'>
                <form>
                  <label for="email"><b>email: </b></label>
                  <input type="text" id='nombre' name='nombre' placeholder='example@bekesantos.com' required="true" />
                  <br />
                  <label for="cedula"><b>cedula:</b></label>
                  <input type='password' id='email' name='email' placeholder='*******' required="true" />
                  <br />
                  <button><b>Enviar</b></button>
                  <hr />

                  <Link to="/ayuda"><b>ayuda?</b></Link>
                  <br></br>
                  <Link to="/tercera">Ir a la tercera página</Link>

                </form>
              </div>
            </div>

            <div className='cuadro-bajo'>
              <div className='texto'>
                <p>numero de oficiona: 0212-870-70-69</p>
                <p>Español(españa)English Italiano Frances</p>
                <p>numero de oficiona: 0212-870-70-69</p>
              </div> 
            </div>

          </div>
        } />

        <Route path="/ayuda" element={<SegundaPagina />} />
        <Route path="/tercera" element={<TerceraPagina />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
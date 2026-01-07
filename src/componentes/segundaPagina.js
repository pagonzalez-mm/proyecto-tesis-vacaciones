import React from "react";
import imagen1 from "../imagenes/bekesantos-imagen.png"
import "../estilos/segundaPagina.css"

function SegundaPagina() {
  return (
<div className="pagina2">
    <div className="cabeza-registro">
      <img className="imagen-registro" alt="imagen bekesantos" src={imagen1}></img>
      <h1 className="titulo-registro">Solicitud de Vacaciones</h1>
      <div className="parrafos-registro">
        <p><b>tecnologia de la informacion</b></p>
        <p className="parrafo-achalay"><b>Achalay C.A</b></p>
        <p><b>j-3079487-0</b></p>
      </div>
    </div>

    <div className="parrafo-solo">
        <p>  hola Pablo Gonzalez ha Acumulado un total de 15 años de servicio en la empresa. Actualmente, 
            dispone de 29 dias de vacaciones disponibles
        </p>
    </div>

    <div className="fecha">
        <div className="inicio-fin">   
            <label for="cedula"><b>Inicio de vacaciones:</b></label>
            <input type="date" id='nombre' name='nombre' placeholder='example@bekesantos.com' required="true" />
            <br/>
            <label for="cedula"><b>Fin de vacaciones:        </b></label>
            <input type='date' id='email' name='email' placeholder='*******' required="true" />   
        </div>
        <div className="parrafo-fecha">
        <p>  
            El Dia que ha elegido para vacacionar, sin considerar fines de semana y feriados es: 10 dias. 
        </p>
    </div>
        

    </div>

    <div className="dias-disfrutar">
        <p><b>Cuantos Dias planea disfrutar:</b></p>
    </div>

    <hr></hr>
    <div className="supervisor-suplente">

            <label for="supervisores"><b>Supervisor:</b></label>
            <select id="supervisores" name="supervisores">
            <option value="diego">Diego Gonzalez</option>
            <option value="pablo">Pablo Gonzalez</option>
            <option value="kariainny">Kariainny Gonzalez</option>
            <option value="brayam">Brayam Gonzalez</option>
            </select>

            <label for="supervisores"><b>Suplentes:</b></label>
            <select id="supervisores" name="supervisores">
            <option value="diego">Rufo Montero</option>
            <option value="pablo">Santiago Montero</option>
            <option value="kariainny">Alberto Montero</option>
            <option value="brayam">DiMaria Montero</option>
            </select>

    </div>

    <div className="tabla">
        <table border="4">
        <tr className="fila">
            <td>LEA LAS OPCIONES DE TIPO DE PAGO</td>
        </tr>
        <tr>
            <td><b>Anticipar:</b> Recibir el pago de los dias de salario
            , dias del periodo a disfrutar y bono vacacional.</td>
        </tr>
        <tr>
            <td><b>No Anticipar:</b> Solo recibir el pago del bono vacacional,
            manteniendo el abonado quincenal.</td>
        </tr>
        </table>

    </div>

            <div className="preferencia-pago">
                
            <label for="pago"><b>Seleccione pago de preferencia:</b></label>
            <select id="pago" name="pago">
            <option value="Anticipar">Anticipar</option>
            <option value="No Anticipar">No Anticipar</option>
            </select>
        
            </div>


            <div className="firma">
                <label for="firma"><b>FIRMA:</b></label>
                <div className="cuadro-firma"></div>
            </div>


            <div className="boton-enviar">
                <button>Enviar</button>
            </div>

</div>
  );
}




export default SegundaPagina;
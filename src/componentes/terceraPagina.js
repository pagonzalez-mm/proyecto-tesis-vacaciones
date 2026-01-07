import React from "react";
import "../estilos/terceraPagina.css"

function TerceraPagina() {
  return (
    <div className="pagina-registro">
            <hr></hr>
        <div className="cabeza-informacion">

            <div className="titulo-informacion">
                <h1><b><i>BekeSantos</i></b></h1>
                <div className="fecha-informacion">
                <h2>Fecha: 6 mayo 2025</h2>
            </div>
            </div>
   
            <div className="parrafos-ambos">
                <p>Achalay C.A.</p>
                <p>J-3079487-0</p>
            </div>

        </div>

        <div className="cuadro-1">

        <table class="tabla-datos">
        <tr>
            <th>Nombre del trabajador: </th>
            <td></td>
        </tr>
        <tr>
            <th>Correo: </th>
            <td></td>
        </tr>
        <tr>
            <th>Tipo de pago: </th>
            <td></td>
        </tr>
        <tr>
            <th>Días disponibles: </th>
            <td></td>
        </tr>
        <tr>
            <th>Supervisor: </th>
            <td></td>
        </tr>
        <tr>
            <th>Suplente: </th>
            <td></td>
        </tr>
        </table>
        </div>

        <div className="cuadro-2">

        <table class="tabla-fechas">
        <tr>
            <th></th>
            <th>Fechas:</th>
            <td rowspan="2">Total de dias habiles a disfrutar:</td>
        </tr>
        <tr>
            <th>Fecha Inicio: </th>
            <td></td>
        </tr>
        <tr>
            <th>Fecha Fin: </th>
            <td></td>
        </tr>
        <tr>
            <th>Fecha reintegro </th>
            <td></td>
        </tr>
        </table>

        </div>

    <di className="parrafo-2">
        <h3><u>NOTA:</u> Recuerde Solicitar su Disfrute con al menor 15 días de anticipación</h3>
    </di>
<div className="capital-humano">

    <table class="tabla-humano">

        <tr>
            <th colSpan="2">PARA EL USO DE CAPITAL HUMANO: </th>
        </tr>
        <tr>
            <th>RECIBIDO POR:</th>
            <th>Fecha:</th>
            <th>Nomina de Pago:</th>
        </tr>
        <tr>
            <th></th>
            <td></td>
            <td className="cuadro-mes">
            <table>
                <tr>
                    <th>Mes:</th>
                    <th>1° Quinc:</th>
                    <th>2° Quinc:</th>  
                </tr>
                <tr>
                    <th></th>
                    <th></th>
                    <th></th>     
                </tr>
            </table>
            </td>
        </tr>

        <tr>
            <th>Periodo:</th>
            <td></td>
            <th>Observaciones:</th>
        </tr>
        <tr>
            <th>Dias disfrutar:</th>
            <th></th>
            <th rowspan="3"></th>
        </tr>
        <tr>
            <th>Dias pendientes:</th>
            <th></th>    
        </tr>
        <tr>
            <th>Bono vacacional:</th>
            <th></th>
        </tr>
    </table>
    <di className="parrafo-3">
        <h3>CCHH-2022</h3>
    </di>

        </div>

        <div className="firma">
        <label for="firma-2"><b>FIRMA:</b></label>
        <div className="cuadro-firma"></div>
        </div>

        <hr className="raya-1"></hr>

        
        <div className="tres-parrafos">
        <p>numero de oficiona: 0212-870-70-69</p>
        <p>Español(españa)English Italiano Frances</p>
        <p>numero de oficiona: 0212-870-70-69</p>
        </div>
    </div>
  );
}

export default TerceraPagina;

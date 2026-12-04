const campoTarea=document.querySelector('#campo-tarea');
const botonAgregar=document.querySelector('#boton-agregar');
const mensajeError=document.querySelector('#listaTareas');
const mensajeVacio=document.querySelector('#mensaje-vacio');
const contadores=document.querySelector('#contadores');
const barraProgreso=document.querySelector('#barra-progreso');
const textoProgreso=document.querySelector('#texto-progreso');

function actualizarResumen(){
    const total= listaTareas.children.length;
    const completadas=listaTareas.querySelectorAll('completada').length;
    const pendientes=total.completadas;
    let porcentaje=0;

    if(total>0){
        porcentaje=Math.round((completadas/total)*100);
    }
    contadores.textContent = 'total: '+total+ ' | Completadas: '+completadas+' | Pendientes'+pendientes;
    barraProgreso.style.width=porcentaje + '%';
    textoProgreso.textContent = porcentaje +' % completado';
    mensajeVacio.classList.toggle('oculto',total>0);
}
const campoTarea=document.querySelector('#campo-tarea');
const botonAgregar=document.querySelector('#boton-agregar');
const mensajeError=document.querySelector('#mensaje-error'); //apuntaba a #lista-tareas en el commit anterior, arreglao
const mensajeVacio=document.querySelector('#mensaje-vacio');
const contadores=document.querySelector('#contadores');
const barraProgreso=document.querySelector('#barra-progreso');
const textoProgreso=document.querySelector('#texto-progreso');
const listaTareas = document.querySelector('#lista-tareas'); // se me habia olvidado agregar esta, nota para commit 
function actualizarResumen(){
    const total= listaTareas.children.length;
    const completadas=listaTareas.querySelectorAll('.completada').length;
    const pendientes=total-completadas; //habia un punto en vez de resta
    let porcentaje=0;

    if(total>0){
        porcentaje=Math.round((completadas/total)*100);
    }
    contadores.textContent = 'Total: '+total+ ' | Completadas: '+completadas+' | Pendientes: '+pendientes;
    barraProgreso.style.width=porcentaje + '%';
    textoProgreso.textContent = porcentaje +' % Completado';
    mensajeVacio.classList.toggle('oculto',total>0);
}

function crearTarea(texto){
    const item=document.createElement('li');
    item.classList.add('tarea');
    
    const textoTarea=document.createElement('span');
    textoTarea.textContent=texto;

    const botonCompletar=document.createElement('button');
    botonCompletar.textContent='Completar';
    botonCompletar.classList.add('boton-completar'); //apuntaba a eliminar en el commit anterior, confusiones

    const botonEliminar=document.createElement('button');
    botonEliminar.textContent='Eliminar';
    botonEliminar.classList.add('boton-eliminar');

    const botones=document.createElement('div');
    botones.append(botonCompletar,botonEliminar);

    item.append(textoTarea,botones);
    return item;
}

function agregarTarea(){
    const texto=campoTarea.value.trim();

    if(texto===''){
        mensajeError.textContent='Escribe una tarea antes de agregar'; //correcion, decia escrone
        return;
    }
    mensajeError.textContent='';
    listaTareas.append(crearTarea(texto));
    campoTarea.value='';
    actualizarResumen();
}
botonAgregar.addEventListener('click',agregarTarea);

campoTarea.addEventListener('keydown',function(evento) {
    if(evento.key==='Enter'){
        agregarTarea();
    }

});

listaTareas.addEventListener('click',function(evento){
const boton=evento.target;
const item=boton.closest('li');

if(boton.classList.contains('boton-completar')){
    item.classList.add('completada');
    boton.disabled = true; 
    }else if(boton.classList.contains('boton-eliminar')){
        item.remove();
    }

    actualizarResumen();
});

actualizarResumen();
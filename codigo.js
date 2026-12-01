// Actualizar barra de progreso
function actualizarProgreso() {
    const total = document.querySelectorAll('#lista-habitos li').length;
    const completados = document.querySelectorAll('#lista-habitos input:checked').length;
    const porcentaje = Math.round((completados / total) * 100);
    
    document.getElementById('barra-progreso').style.width = porcentaje + '%';
    document.getElementById('porcentaje').textContent = porcentaje + '% completado';
    
    guardarDatos();
}

// Guardar en almacenamiento local
function guardarDatos() {
    const habitos = [];
    document.querySelectorAll('#lista-habitos input').forEach((check, i) => {
        habitos[i] = check.checked;
    });
    localStorage.setItem('life-so-habitos', JSON.stringify(habitos));
    localStorage.setItem('life-so-notas', document.getElementById('notas').value);
}

// Cargar datos guardados
function cargarDatos() {
    const habitos = JSON.parse(localStorage.getItem('life-so-habitos')) || [];
    document.querySelectorAll('#lista-habitos input').forEach((check, i) => {
        check.checked = habitos[i] || false;
    });
    document.getElementById('notas').value = localStorage.getItem('life-so-notas') || '';
    actualizarProgreso();
}

// Eventos
document.querySelectorAll('#lista-habitos input').forEach(check => {
    check.addEventListener('change', actualizarProgreso);
});

document.getElementById('boton-guardar').addEventListener('click', () => {
    guardarDatos();
    alert('✅ ¡Guardado con éxito!');
});

// Cargar al iniciar
cargarDatos();
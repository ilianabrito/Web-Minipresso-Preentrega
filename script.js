window.addEventListener('scroll', () => {
    const wrapper = document.querySelector('.seccion-pasos-wrapper');
    const fill = document.getElementById('progressFill');
    const cards = document.querySelectorAll('.tarjeta-paso');
    
    if (!wrapper || !fill) return;

    const rect = wrapper.getBoundingClientRect();
    // Este cálculo mantiene la sección fija mientras el wrapper esté en pantalla
    let progress = (window.innerHeight - rect.top) / (rect.height * 0.8);
    progress = Math.min(Math.max(progress, 0), 1);

    // 1. Barra de progreso
    fill.style.width = (progress * 100) + '%';

    // 2. Aparición de tarjetas (cada una aparece en un tramo del progreso)
    cards.forEach((card, idx) => {
        let threshold = (idx * 0.25); 
        if (progress >= threshold) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        } else {
            card.style.opacity = '0.3';
            card.style.transform = 'translateY(20px)';
        }
    });
});

// --- 1. LÓGICA DE LOS PUNTOS DE DISEÑO (Pestañas con signo +) ---
document.addEventListener('DOMContentLoaded', () => {
    const designPoints = document.querySelectorAll('.design-point');

    designPoints.forEach(point => {
        const button = point.querySelector('.pulse-badge');
        if (!button) return;

        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Evita que se cierre al hacer clic en el mismo botón
            
            // Si el elemento ya está activo, lo cierra, si no, abre este y cierra los demás
            const isActive = point.classList.contains('active');
            designPoints.forEach(p => p.classList.remove('active'));
            
            if (!isActive) {
                point.classList.add('active');
            }
        });
    });

    // Cierra cualquier cartel al hacer clic fuera
    document.addEventListener('click', () => {
        designPoints.forEach(p => p.classList.remove('active'));
    });
});
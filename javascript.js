document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('embers-canvas');
    const ctx = canvas.getContext('2d');
    let embers = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createEmbers() {
        embers = Array.from({ length: 28 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2.2 + 0.8,
            speedY: Math.random() * 0.45 + 0.15,
            driftX: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.55 + 0.2
        }));
    }

    function animateEmbers() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        embers.forEach(p => {
            p.y -= p.speedY;
            p.x += p.driftX;

            if (p.y < -10) {
                p.y = canvas.height + 10;
                p.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(243, 198, 105, ${p.alpha})`;
            ctx.fill();
        });
        requestAnimationFrame(animateEmbers);
    }

    resizeCanvas();
    createEmbers();
    animateEmbers();
    window.addEventListener('resize', () => {
        resizeCanvas();
        createEmbers();
    });

    const keyButtons = document.querySelectorAll('.key-btn');
    const detailKeys = document.getElementById('detail-keys');
    const detailTitle = document.getElementById('detail-title');
    const detailDesc = document.getElementById('detail-desc');

    keyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            keyButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            detailKeys.textContent = btn.dataset.keys;
            detailTitle.textContent = btn.dataset.title;
            detailDesc.textContent = btn.dataset.desc;
        });
    });

    const versionsData = {
        v1: {
            title: 'Identidad Visual Renovada',
            items: [
                'Rediseño completo de escenarios, personajes y objetos con un estilo ilustrado de fantasía oscura y tonos dorados.',
                'Integración estética total entre el protagonista, los guardianes y los mecanismos antiguos del santuario.',
                'Efectos luminosos cálidos para los puntos de control y destellos esmeralda para los poderes temporales.'
            ]
        },
        v2: {
            title: 'Atmósfera Viva e Interfaz Renovada',
            items: [
                'Fondos de profundidad suavizados con neblina dorada y torres góticas envolventes.',
                'Nuevo medidor de salud con corazones de rubí engarzados en oro que laten con fuerza cuando queda poca vida.',
                'Pantalla de inicio animada con péndulo en movimiento, engranajes giratorios y brasas flotantes.'
            ]
        },
        v3: {
            title: 'Expansión del Bastión y Nuevos Desafíos',
            items: [
                'Nuevos sectores por explorar con caminos ampliados y un nuevo Reloj de Control.',
                'Regreso del Herrero Vaelen con la mejora Ráfaga Crono para atacar a distancia.',
                'Nuevos enemigos acorazados con escudo y el enfrentamiento contra el temible Ariete de Caldera.'
            ]
        },
        v4: {
            title: 'Caldera Volcánica y Edición Definitiva',
            items: [
                'Transición dinámica del entorno hacia una fundición volcánica con chimeneas humeantes y ríos de lava.',
                'Escenarios de catedrales relojeras con iluminación atmosférica mejorada.',
                'Experiencia pulida y fluida de principio a fin lista para jugar.'
            ]
        }
    };

    const tabButtons = document.querySelectorAll('.tab-btn');
    const versionContent = document.getElementById('version-content');

    function renderVersion(key) {
        const data = versionsData[key];
        versionContent.innerHTML = `
            <h3>${data.title}</h3>
            <ul>
                ${data.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        `;
    }

    tabButtons.forEach(tab => {
        tab.addEventListener('click', () => {
            tabButtons.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderVersion(tab.dataset.version);
        });
    });

    renderVersion('v1');
});

const downloadBtn = document.getElementById('btn-download-game');
    const downloadStatus = document.getElementById('download-status');

    if (downloadBtn && downloadStatus) {
        downloadBtn.addEventListener('click', () => {
            downloadStatus.textContent = 'Iniciando descarga de Hora Rota: Santuario Áureo...';
            downloadStatus.classList.add('is-downloading');

            setTimeout(() => {
                downloadStatus.textContent = 'Descarga iniciada • Revisa tu carpeta de Descargas';
            }, 2500);
        });
    }
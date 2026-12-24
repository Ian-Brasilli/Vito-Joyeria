/* ============================================================
   VITO JOYAS — JS PRINCIPAL
   ============================================================ */

// --- CARRUSEL ---
let indiceActual = 0;
const items = document.querySelectorAll('.carrusel-item');
const totalItems = items.length;

function actualizarCarrusel() {
    if (totalItems === 0) return;
    items.forEach(item => item.classList.remove('active', 'prev', 'next', 'hidden'));

    if (totalItems === 1) {
        items[0].classList.add('active');
        return;
    }

    const indiceAnterior = (indiceActual - 1 + totalItems) % totalItems;
    const indiceSiguiente = (indiceActual + 1) % totalItems;

    items[indiceActual].classList.add('active');
    items[indiceAnterior].classList.add('prev');
    items[indiceSiguiente].classList.add('next');

    items.forEach((item, index) => {
        if (index !== indiceActual && index !== indiceAnterior && index !== indiceSiguiente) {
            item.classList.add('hidden');
        }
    });
}

function moverCarrusel(direccion) {
    indiceActual = (indiceActual + direccion + totalItems) % totalItems;
    actualizarCarrusel();
}

items.forEach((item) => {
    item.addEventListener('click', (e) => {
        if (e.target.closest('button') || e.target.closest('a')) return;
        if (item.classList.contains('prev')) moverCarrusel(-1);
        if (item.classList.contains('next')) moverCarrusel(1);
    });
});

if (totalItems > 0) actualizarCarrusel();

// --- HERO ROTATIVO (cada 3 segundos) ---
const heroBgs = document.querySelectorAll('.hero-bg');
if (heroBgs.length > 1) {
    let heroActual = 0;
    setInterval(() => {
        heroBgs[heroActual].classList.remove('active');
        heroActual = (heroActual + 1) % heroBgs.length;
        heroBgs[heroActual].classList.add('active');
    }, 3000);
}

// --- MENÚ MÓVIL ---
function toggleMenu() {
    const menu = document.getElementById('menu-principal');
    if (menu) menu.classList.toggle('abierto');
}

function cerrarMenu() {
    const menu = document.getElementById('menu-principal');
    if (menu) menu.classList.remove('abierto');
}

document.addEventListener('click', (e) => {
    const menu = document.getElementById('menu-principal');
    const toggle = document.querySelector('.menu-toggle');
    if (!menu || !toggle) return;
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.classList.remove('abierto');
    }
});

// --- MODAL CATÁLOGO ---
function abrirCatalogo() {
    const modal = document.getElementById('catalogo-modal');
    modal.classList.add('activo');
    document.body.style.overflow = 'hidden';
}

function cerrarCatalogo(e) {
    if (e && e.target !== e.currentTarget) return;
    const modal = document.getElementById('catalogo-modal');
    modal.classList.remove('activo');
    document.body.style.overflow = '';
}

// --- FILTRO CATEGORÍAS ---
function filtrarCatalogo(cat, btn) {
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    document.querySelectorAll('.catalogo-item').forEach(item => {
        const c = item.getAttribute('data-categoria') || '';
        item.style.display = (cat === 'todas' || c === cat) ? '' : 'none';
    });
}

// --- MODAL PRODUCTO AMPLIADO ---
function abrirProducto(id) {
    let item = document.querySelector(`.catalogo-item[data-id="${id}"]`);
    if (!item) {
        item = document.querySelector(`.carrusel-item[data-id="${id}"]`);
    }
    if (!item) return;

    const nombre = item.querySelector('h3')?.textContent || '';
    const precio = item.querySelector('.precio')?.textContent || '';
    const cat = item.getAttribute('data-categoria') || '';
    const imgPrincipal = item.querySelector('img')?.getAttribute('src') || '';

    let wspHref = item.querySelector('.btn-wsp-mini')?.getAttribute('href');
    if (!wspHref) {
        const texto = `Hola Vito Joyas, me interesa el producto ${nombre} (${precio}). ¿Está disponible?`;
        wspHref = `https://wa.me/5491173620314?text=${encodeURIComponent(texto)}`;
    }

    document.getElementById('pm-nombre').textContent = nombre;
    document.getElementById('pm-precio').textContent = precio;
    document.getElementById('pm-categoria').textContent = cat ? 'Categoría: ' + cat : '';
    document.getElementById('pm-img').src = imgPrincipal;
    document.getElementById('pm-img').alt = nombre;
    document.getElementById('pm-wsp').href = wspHref;
    document.getElementById('pm-producto-id').value = id;

    const miniCont = document.getElementById('pm-miniaturas');
    miniCont.innerHTML = '';
    const galeria = item.getAttribute('data-galeria');
    let imgs = [imgPrincipal];
    if (galeria) {
        try {
            const arr = JSON.parse(galeria);
            imgs = arr.map(x => '/img/productos/' + x);
        } catch (e) {}
    }

    imgs.forEach((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = nombre;
        img.className = 'pm-mini' + (i === 0 ? ' activo' : '');
        img.onclick = () => {
            document.getElementById('pm-img').src = src;
            document.querySelectorAll('.pm-mini').forEach(m => m.classList.remove('activo'));
            img.classList.add('activo');
        };
        miniCont.appendChild(img);
    });

    document.getElementById('pm-consulta-msg').textContent = '';
    document.getElementById('pm-consulta-form').reset();
    document.getElementById('pm-producto-id').value = id;
    cambiarPlaceholderContacto();

    const modal = document.getElementById('producto-modal');
    modal.classList.add('activo');
    document.body.style.overflow = 'hidden';
}

function cerrarProducto(e) {
    if (e && e.target !== e.currentTarget) return;
    const modal = document.getElementById('producto-modal');
    modal.classList.remove('activo');
    document.body.style.overflow = '';
}

// Cambiar placeholder según tipo de contacto
function cambiarPlaceholderContacto() {
    const tipo = document.querySelector('input[name="tipo_contacto"]:checked')?.value || 'whatsapp';
    const input = document.getElementById('pm-contacto');
    if (!input) return;
    if (tipo === 'whatsapp') {
        input.type = 'tel';
        input.placeholder = 'Tu número de WhatsApp (ej: 11 1234-5678)';
    } else {
        input.type = 'email';
        input.placeholder = 'Tu correo electrónico';
    }
}

// Zoom en imagen principal
document.addEventListener('DOMContentLoaded', () => {
    const img = document.getElementById('pm-img');
    if (img) {
        img.addEventListener('click', () => {
            img.classList.toggle('zoom');
        });
    }
});

// --- ENVIAR CONSULTA RÁPIDA ---
function enviarConsulta(e) {
    e.preventDefault();
    const form = e.target;
    const msg = document.getElementById('pm-consulta-msg');
    const data = new FormData(form);
    const nombre = (data.get('nombre') || '').trim();
    const tipo = data.get('tipo_contacto');
    const contacto = (data.get('contacto') || '').trim();
    const mensaje = (data.get('mensaje') || '').trim();

    msg.textContent = '';
    msg.style.color = '';

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;

    if (nombre.length < 2) {
        msg.textContent = 'Ingresá tu nombre (mínimo 2 caracteres).';
        msg.style.color = '#e74c3c';
        return;
    }

    if (!soloLetras.test(nombre)) {
        msg.textContent = 'El nombre solo puede contener letras y espacios.';
        msg.style.color = '#e74c3c';
        return;
    }

    if (!contacto) {
        msg.textContent = 'Ingresá un medio de contacto.';
        msg.style.color = '#e74c3c';
        return;
    }

    if (tipo === 'email' && !/^\S+@\S+\.\S+$/.test(contacto)) {
        msg.textContent = 'Ingresá un email válido.';
        msg.style.color = '#e74c3c';
        return;
    }

    if (tipo === 'whatsapp' && contacto.replace(/\D/g, '').length < 8) {
        msg.textContent = 'Ingresá un número de WhatsApp válido (mínimo 8 dígitos).';
        msg.style.color = '#e74c3c';
        return;
    }

    if (mensaje.length < 5) {
        msg.textContent = 'El mensaje debe tener al menos 5 caracteres.';
        msg.style.color = '#e74c3c';
        return;
    }

    fetch('/api/consulta.php', { method: 'POST', body: data })
        .then(r => r.json())
        .then(res => {
            if (res.ok) {
                msg.textContent = '¡Consulta enviada! Te contactamos pronto.';
                msg.style.color = '#2ecc71';
                form.reset();
                cambiarPlaceholderContacto();
            } else {
                msg.textContent = res.error || 'No se pudo enviar.';
                msg.style.color = '#e74c3c';
            }
        })
        .catch(() => {
            msg.textContent = 'Error de conexión.';
            msg.style.color = '#e74c3c';
        });
}

// --- CALCULADORA DE ORO ---
function abrirCalculadora() {
    const modal = document.getElementById('calc-oro-modal');
    modal.classList.add('activo');
    document.body.style.overflow = 'hidden';
}

function cerrarCalculadora(e) {
    if (e && e.target !== e.currentTarget) return;
    const modal = document.getElementById('calc-oro-modal');
    modal.classList.remove('activo');
    document.body.style.overflow = '';
}

function getConfigOro() {
    const modal = document.getElementById('calc-oro-modal');
    if (!modal) return null;
    const d = modal.dataset;
    return {
        precio_24k: parseFloat(d.precio24) || 0,
        ajustes: {
            excelente: parseFloat(d.ajExcelente) || 100,
            bueno:     parseFloat(d.ajBueno) || 90,
            regular:   parseFloat(d.ajRegular) || 80
        },
        danado_min: parseFloat(d.ajDanadoMin) || 30,
        danado_max: parseFloat(d.ajDanadoMax) || 70,
        purezas: {
            '24': parseFloat(d.pur24) || 0.999,
            '22': parseFloat(d.pur22) || 0.916,
            '18': parseFloat(d.pur18) || 0.75,
            '14': parseFloat(d.pur14) || 0.585,
            '10': parseFloat(d.pur10) || 0.417
        }
    };
}

function calcularOro() {
    const CONFIG_ORO = getConfigOro();
    if (!CONFIG_ORO) return;

    const inputPeso = document.getElementById('calc-peso');
    let peso = parseFloat(inputPeso.value) || 0;

    if (peso <= 0) {
        alert('Ingresá un peso mayor a 0.');
        inputPeso.focus();
        return;
    }

    peso = Math.round(peso * 10) / 10;
    inputPeso.value = peso.toFixed(1);

    const kilate = document.getElementById('calc-kilates').value;
    const estado = document.getElementById('calc-estado').value;

    const precio24 = CONFIG_ORO.precio_24k || 0;
    const pureza = CONFIG_ORO.purezas[kilate] || 0;
    const precioGramo = precio24 * pureza;
    const valorBase = peso * precioGramo;

    const fmt = (n) => '$ ' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const estadoTexto = {
        excelente: 'Excelente',
        bueno: 'Bueno',
        regular: 'Regular',
        danado: 'Dañado / con impurezas'
    }[estado] || estado;

    if (estado === 'danado') {
        const pMin = Math.min(CONFIG_ORO.danado_min, CONFIG_ORO.danado_max) / 100;
        const pMax = Math.max(CONFIG_ORO.danado_min, CONFIG_ORO.danado_max) / 100;
        const vMin = valorBase * pMin;
        const vMax = valorBase * pMax;

        document.getElementById('calc-valor').textContent = `${fmt(vMin)} a ${fmt(vMax)}`;
        document.getElementById('calc-detalle').textContent =
            `Dependiendo de los daños o impurezas. Peso: ${peso.toFixed(1)} g · ${kilate}k · Estado: ${estadoTexto}`;
    } else {
        const ajuste = (CONFIG_ORO.ajustes[estado] || 100) / 100;
        const valor = valorBase * ajuste;

        document.getElementById('calc-valor').textContent = fmt(valor);
        document.getElementById('calc-detalle').textContent =
            `Peso: ${peso.toFixed(1)} g · ${kilate}k · Estado: ${estadoTexto}`;
    }
}

// --- SCROLL REVEAL ---
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('visible');
                    obs.unobserve(en.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(r => obs.observe(r));
    } else {
        reveals.forEach(r => r.classList.add('visible'));
    }
});

// --- ESC cierra modales ---
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        cerrarCatalogo();
        cerrarProducto();
        cerrarCalculadora();
    }
});

// Bloquear e, E, + y - en el campo de peso de la calculadora
document.addEventListener('DOMContentLoaded', () => {
    const pesoInput = document.getElementById('calc-peso');
    if (!pesoInput) return;

    pesoInput.addEventListener('keydown', (e) => {
        if (['e', 'E', '+', '-'].includes(e.key)) {
            e.preventDefault();
        }
    });

    pesoInput.addEventListener('input', () => {
        let val = pesoInput.value;
        val = val.replace(/[^0-9.]/g, '');
        const partes = val.split('.');
        if (partes.length > 2) {
            val = partes[0] + '.' + partes.slice(1).join('');
        }
        if (partes.length === 2 && partes[1].length > 1) {
            val = partes[0] + '.' + partes[1].slice(0, 1);
        }
        pesoInput.value = val;
    });
});

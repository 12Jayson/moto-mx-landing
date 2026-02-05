
function insertIframeMap() {
    // 1. Busca el div contenedor usando la CLASE ".map-placeholder"
    const mapDiv = document.querySelector(".map-placeholder"); 
    
    if (!mapDiv) {
        console.error("Error: No se encontró el div con la clase .map-placeholder. Asegúrate de que el div exista y que el CSS le dé altura.");
        return; 
    }

    // 2. Define la URL del iframe (USA TU PROPIA URL EMBED DE GOOGLE MAPS)
    const iframeSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.44026330954!2d-80.2612053247071!3d25.75343501064601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b897103239e7%3A0xc665b16955a6d36e!2sPOC%20American%20Fusion%20Buffet%20%26%20Sushi!5e0!3m2!1ses!2sus!4v1700000000000!5m2!1ses!2sus"; 

    // 3. Crea el elemento iframe
    const iframe = document.createElement('iframe');
    
    // 4. Asigna atributos y estilos al iframe
    iframe.src = iframeSrc;
    iframe.width = "100%";
    iframe.height = "100%"; 
    
    // Estilos con border-radius de 5px
    iframe.style.border = "0";
    iframe.style.borderRadius = "5px";
    
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";

    // 5. Inserta el iframe dentro del div
    mapDiv.appendChild(iframe);
}

// ===============================================================
// FUNCIÓN 2: MANEJO DE EVENTOS (Tu código original)
// ===============================================================
document.addEventListener('DOMContentLoaded', () => {
    // LLAMADA CLAVE: Inserta el mapa cuando el DOM esté listo
    insertIframeMap(); 

    // --- Tu Código de Navegación y Scroll ---
    const header = document.querySelector('.main-header');
    const mainNavLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('.content-section, #hero'); 
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const HEADER_HEIGHT = header.offsetHeight; 

    // Control del Header Fijo y Menú Móvil
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Desplazamiento Suave
    mainNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
            }

            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - HEADER_HEIGHT, 
                    behavior: 'smooth'
                });
            }
        });
    });

    // Resaltar la sección activa
    function highlightActiveSection() {
        let current = '';
        const scrollPosition = window.scrollY + HEADER_HEIGHT + 200; 

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        if (current === 'hero' || current === '') {
            mainNavLinks.forEach(link => link.classList.remove('active'));
            return;
        }

        mainNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }
    
    highlightActiveSection(); 
});
  document.querySelectorAll('.nav-links a, .hero a').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();
        
        const idSeccion = this.getAttribute('href').substring(1);
        const seccionDestino = document.getElementById(idSeccion);
        
        window.scrollTo({
            top: seccionDestino.offsetTop - 60,
            behavior: 'smooth'
        });
    });
});

const formulario = document.getElementById('form-presupuesto');

formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email-cliente').value;
    
    alert(`¡Gracias por contactar a UML SYSTEM!\n\nHemos recibido tu solicitud. Pronto enviaremos un correo a ${email} para conversar sobre el presupuesto de tu proyecto.`);
    
    formulario.reset();
});
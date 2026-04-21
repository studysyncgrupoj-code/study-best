function irARegistro() {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('register-section').style.display = 'block';
}

function irALogin() {
    document.getElementById('register-section').style.display = 'none';
    document.getElementById('login-section').style.display = 'block';
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("¡Vale mía! Entrando con toda...");
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("¡Melo! Usuario creado.");
    irALogin();
});



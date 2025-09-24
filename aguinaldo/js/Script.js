document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('aguinaldoForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const sueldo = parseFloat(document.getElementById('sueldo').value);
        const meses = parseInt(document.getElementById('meses').value);

        if (isNaN(sueldo) || isNaN(meses) || sueldo < 0 || meses < 0) {
            alert("Por favor ingrese valores válidos.");
            return;
        }

        const años = Math.floor(meses / 12);
        const sobrantes = meses % 12;

        let aguinaldo = años * 2000;
        aguinaldo = Math.min(aguinaldo, 10000);
        aguinaldo += sobrantes * 100;

        const total = sueldo + aguinaldo;

        document.getElementById('resNombre').textContent = nombre;
        document.getElementById('resAguinaldo').textContent = aguinaldo.toFixed(2);
        document.getElementById('resTotal').textContent = total.toFixed(2);

        document.getElementById('resultado').classList.remove('d-none');
    });
});

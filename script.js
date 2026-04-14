export const validarMatriz = (id) => {
    const inputs = document.querySelectorAll(`#${id} input`);
    const valores = [];
    let fila = [];
    const cols = parseInt(document.getElementById('cols').value);

    for (let input of inputs) {
        const val = parseFloat(input.value);
        if (isNaN(val)) throw new Error("Todos los campos deben ser numéricos");
        fila.push(val);
        if (fila.length === cols) {
            valores.push(fila);
            fila = [];
        }
    }
    return valores;
};

export const sumarMatrices = (m1, m2) => {
    return m1.map((fila, i) => fila.map((val, j) => val + m2[i][j]));
};
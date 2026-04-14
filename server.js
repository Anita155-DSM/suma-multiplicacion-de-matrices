import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/operacion', (req, res) => {
    const { m1, m2, tipo } = req.body;
    let resultado;

    if (tipo === 'suma') {
        resultado = m1.map((f, i) => f.map((v, j) => v + m2[i][j]));
    } else if (tipo === 'multiplicar') {
        // Lógica de multiplicación (Fila x Columna)
        resultado = m1.map((fila, i) => {
            return m2[0].map((_, j) => {
                return fila.reduce((acc, _, k) => acc + m1[i][k] * m2[k][j], 0);
            });
        });
    }
    res.json({ resultado });
});

app.listen(3000, () => console.log("Servidor Node en puerto 3000"));
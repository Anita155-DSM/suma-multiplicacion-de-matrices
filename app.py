from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

@app.route('/calcular', methods=['POST'])
def calcular():
    data = request.json
    m1 = np.array(data['m1'])
    m2 = np.array(data['m2'])
    operacion = data['tipo']
    
    if operacion == 'suma':
        res = m1 + m2
    else:
        # Multiplicación matricial (dot product)
        res = np.dot(m1, m2)
        
    return jsonify({"resultado": res.tolist()})

if __name__ == '__main__':
    app.run(port=5000)
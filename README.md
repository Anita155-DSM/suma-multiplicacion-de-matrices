# Seminario Actualizacion

Aplicacion para operar matrices desde el navegador, con dos backends disponibles:

- Node.js con Express
- Python con Flask

## Requisitos

- Node.js 18 o superior
- Python 3.13 o compatible
- Windows PowerShell

## Estructura del proyecto

- `index.html`: interfaz principal
- `script.js`: logica de utilidades del frontend
- `server.js`: backend Node.js
- `app.py`: backend Python con Flask
- `package.json`: dependencias y scripts de Node
- `requirements.txt`: dependencias de Python

## Instalacion

### 1. Instalar dependencias de Node

Desde la carpeta del proyecto:

```powershell
npm install
```

### 2. Instalar dependencias de Python

Usa el entorno virtual del proyecto:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Inicializar el proyecto

### Opcion A: Backend Node.js

En una terminal:

```powershell
node server.js
```

El servidor debe quedar disponible en:

```text
http://127.0.0.1:3000
```

### Opcion B: Backend Python (Flask)

En otra terminal:

```powershell
.\.venv\Scripts\python.exe app.py
```

El servidor debe quedar disponible en:

```text
http://127.0.0.1:5000
```

## Uso en el navegador

1. Abre `index.html` en el navegador o con Live Server.
2. Ingresa filas y columnas.
3. Haz clic en `Dibujar Matrices`.
4. Elige el backend en el selector:
   - `Local (Navegador)` para calcular sin servidor
   - `Servidor Node.js`
   - `Servidor Python (Flask)`
5. Presiona `Sumar` o `Multiplicar`.

## Verificacion rapida

### Probar Node

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3000/operacion -ContentType 'application/json' -Body '{"m1":[[1,2],[3,4]],"m2":[[5,6],[7,8]],"tipo":"suma"}'
```

### Probar Python

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/calcular -ContentType 'application/json' -Body '{"m1":[[1,2],[3,4]],"m2":[[5,6],[7,8]],"tipo":"suma"}'
```

## Solucion de problemas

### `ModuleNotFoundError: No module named 'flask'`

Eso significa que se esta usando el Python global y no el entorno virtual. Ejecuta:

```powershell
.\.venv\Scripts\Activate.ps1
python app.py
```

O usa directamente el ejecutable del entorno:

```powershell
.\.venv\Scripts\python.exe app.py
```

### `Failed to fetch`

Verifica que el backend elegido este encendido y que el puerto coincida:

- Node: `127.0.0.1:3000`
- Flask: `127.0.0.1:5000`

## Notas

- El proyecto usa `type: module` en Node, asi que `server.js` debe ejecutarse como ESM.
- Si cambias dependencias, actualiza `package.json`, `package-lock.json` o `requirements.txt` segun corresponda.

# Creación del Frontend para ECICredit
Este documento describe los pasos para la creación del frontend de la aplicación **ECICredit**, utilizando **React con Vite**, **Bootstrap** y **React Router**.
* Nombre: Geronimo Martinez Nuñez

---

## 1. Creación del Proyecto
Para generar la estructura del frontend, ejecutamos el siguiente comando:

```sh
npm create vite@latest ECICreditFrontend --template react
```

---

## 2. Estructura del Proyecto

El proyecto sigue una estructura modular para facilitar la organización del código:

```
C:.
├───public
└───src
    ├───assets
    ├───components
    ├───layout
    ├───models
    ├───routes
    ├───services
    └───utils
```

---

## 3. Instalación de Dependencias y Configuración de Bootstrap y React Router

Ejecutamos el siguiente comando para instalar todas las dependencias necesarias:

```sh
npm install
```

El archivo **`main.tsx`** debe quedar de la siguiente manera:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import "./index.css";
import AppRoutes from "./routes/routes.tsx";
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById("root")!).render(
  <StrictMode>
      <Router>
        <AppRoutes />
      </Router>
  </StrictMode>
);
```

Para asegurar la instalación de dependencias automática, modificamos el archivo **`package.json`**:

```json
{
  "name": "ecicredit-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.8.4",
    "bootstrap": "^5.3.3",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.4.0"
  },
  "devDependencies": {
    "@eslint/js": "^9.21.0",
    "@types/axios": "^0.9.36",
    "@types/bootstrap": "^5.2.10",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@types/react-router-dom": "^5.3.3",
    "@vitejs/plugin-react": "^4.3.4",
    "eslint": "^9.21.0",
    "eslint-plugin-react-hooks": "^5.1.0",
    "eslint-plugin-react-refresh": "^0.4.19",
    "globals": "^15.15.0",
    "typescript": "~5.7.2",
    "typescript-eslint": "^8.24.1",
    "vite": "^6.2.0"
  }
}


```

Finalmente, ejecutamos el siguiente comando para iniciar el servidor de desarrollo:

```sh
npm run dev
```

---

## 4. Conexión del Frontend con el Backend

Creamos el archivo **`services/api.ts`** con la siguiente configuración para manejar las peticiones HTTP:

```ts
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { "Content-Type": "application/json" }
});

export default api;
```

---

## 5. Ejemplo de Petición para Consumir un Endpoint

A continuación, los servicios para consumir los enpoints expuestos en el controlador:

```ts
import api from "./api";
import { PaymentRequest } from "../models/PaymentRequest";
import { Payment } from "../models/Payment";

export const getAllPayments = async (): Promise<Payment[]> => {
    const response = await api.get<Payment[]>('/ECICredit/Payment/getAll');
    return response.data;
};

export const createPayment = async (paymentRequest: PaymentRequest): Promise<Payment> => {
    const response = await api.put<Payment>('/ECICredit/Payment/createPayment', paymentRequest);
    return response.data;
};
```
---

## 6. Imagen del servicio segun correo
![servicio](assets/ImagenServicio.png)
![servicio](assets/ImagenServicio2.png)



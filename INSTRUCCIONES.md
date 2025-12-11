# SIAT en Línea - Módulo de Bancarización (Simulador)

Este proyecto es una réplica funcional y educativa del **Módulo de Registro Auxiliar de Bancarización** del Servicio de Impuestos Nacionales (SIAT en Línea). Permite simular el flujo completo de registro, validación y envío de información de bancarización para compras y ventas mayores a Bs 50.000.

## 📋 Requisitos Previos

Para ejecutar este proyecto en su computadora, necesita tener instalado:

*   **Node.js** (Versión 16 o superior): [Descargar aquí](https://nodejs.org/)

## 🚀 Instalación y Ejecución

Siga estos pasos sencillos para poner en marcha la aplicación:

1.  **Descomprimir el proyecto**: Extraiga el archivo `.zip` en una carpeta de su elección.
2.  **Abrir la terminal**: Navegue hasta la carpeta del proyecto.
3.  **Instalar dependencias**: Ejecute el siguiente comando para descargar las librerías necesarias:
    ```bash
    npm install
    ```
4.  **Iniciar la aplicación**: Ejecute el comando:
    ```bash
    npm run dev
    ```
5.  **Acceder**: Abra su navegador web e ingrese a la dirección que aparece en la terminal (usualmente `http://localhost:5173`).

---

## 📂 Estructura del Proyecto (Arquitectura Modular)

El código ha sido refactorizado siguiendo estándares profesionales de la industria:

```
src/
├── components/         # Componentes reutilizables de UI y Layout
│   ├── layout/         # Header, Sidebar, Menús
│   └── ui/             # Tarjetas, Botones genéricos
├── data/               # Datos iniciales y mocks (Simulación de BD)
├── modules/            # Módulos de negocio separados
│   ├── auth/           # Pantalla de Login
│   ├── dashboard/      # Pantalla principal
│   └── bancarizacion/  # Núcleo del sistema
│       ├── components/ # Formularios y Carga Masiva
│       └── views/      # Vistas principales (Control, Registro, Consultas)
├── utils/              # Constantes y Estilos globales
└── App.jsx             # Enrutador principal
```

---

## 📖 Guía Técnica y Operativa

### 1. Acceso al Sistema (Login)
*   **Credenciales de Prueba**:
    *   **NIT**: `102070023` (Puede usar también: `4838751013`, `123456789`)
    *   **Usuario**: Cualquier texto (ej: `admin`)
    *   **Contraseña**: Cualquier texto
*   El sistema valida que el NIT esté en la lista de contribuyentes habilitados.

### 2. Módulo 1: Registro de Control de Transacciones
Antes de bancarizar, debe registrar los contratos u operaciones base.
*   **Objetivo**: Registrar contratos de Compras o Ventas >= Bs 50.000.
*   **Funcionalidades**:
    *   **Registro Individual**: Formulario manual para contratos Documentales, Verbales o Permutas.
    *   **Registro Masivo**: Importación de archivos Excel/CSV usando la plantilla `Control_de_Transacciones.xlsx`.
    *   **Validaciones**: Control de importes, fechas y datos del proveedor.

### 3. Módulo 2: Registro de Bancarización (Envío Mensual)
Aquí se reportan los pagos efectivos realizados en un periodo, vinculándolos a los contratos.
*   **Gestión de Periodos**: Cree periodos mensuales (ej: Octubre 2024).
*   **Carga de Archivos**:
    *   **Compras**: Suba el archivo `Registro_Aux_Compras.xlsx` para reportar pagos realizados.
    *   **Ventas**: Suba el archivo `Registro_Aux_Ventas.xlsx` para reportar cobros recibidos.
*   **Cálculos Automáticos**: El sistema suma automáticamente los montos pagados/percibidos y actualiza los totales del periodo.
*   **Bancarización**: El botón **"BANCARIZAR DATOS"** cierra el periodo y genera la constancia de envío (cambia estado a "PRESENTADO").

### 4. Módulo 3: Consultas
*   Permite buscar y visualizar el historial de envíos realizados.
*   Filtros por Gestión y Periodo.
*   Generación de reportes (simulados) de constancia de envío.

---

## 📄 Plantillas Excel Incluidas

En la carpeta raíz del proyecto encontrará 3 archivos Excel listos para probar la carga masiva:

1.  **`Control_de_Transacciones.xlsx`**: Para importar contratos masivamente en el Módulo 1.
2.  **`Registro_Aux_Compras.xlsx`**: Para importar pagos en el Módulo 2 (Pestaña Compras).
3.  **`Registro_Aux_Ventas.xlsx`**: Para importar cobros en el Módulo 2 (Pestaña Ventas).

---

**Desarrollado con React + Vite + TailwindCSS**

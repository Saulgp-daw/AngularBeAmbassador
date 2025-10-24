# AngularBeAmbassador - Proyecto de prueba para nuevos desarrolladores

Este proyecto es un ejercicio para nuevos desarrolladores web, realizado con Angular 19 y Material.  
Incluye un formulario en el componente `Test` que envía datos a la API de BeAmbassador y muestra la respuesta. Se ha incluído el archivo apirequest.json 
con dicha respuesta junto a la carpeta del proyecto.


## Características

- Componente `Test` con formulario:
  - Campos `name` y `description` (obligatorios)
  - Validación de campos requeridos
  - Campo `description` con toggle de visibilidad tipo contraseña
- Llamada HTTP POST al endpoint `https://api.be-ambassador.com/api/developers/test`
- Snackbar para notificaciones de éxito/error
- Traducción dinámica Español/Inglés usando Transloco
- Responsive para escritorio y móvil


## Estructura del proyecto
AngularBeAmbassador/
├─ src/
│ ├─ app/
│ │ ├─ components/
│ │ │ └─ test/
│ │ │ ├─ test.component.ts # Componente con formulario y lógica
│ │ │ ├─ test.component.html # Template del formulario y respuesta API
│ │ │ └─ test.component.scss # Estilos SCSS
│ │ ├─ services/
│ │ │ └─ test.service.ts # Servicio para llamadas HTTP a la API
│ │ └─ transloco/ # Traducciones
│ │ ├─ es.json
│ │ └─ en.json
├─ apirequest.json # Respuesta de la API
├─ angular.json
├─ package.json
└─ README.md


---

## Instalación y ejecución

1. Clonar el repositorio:

git clone https://github.com/Saulgp-daw/AngularBeAmbassador.git
cd AngularBeAmbassador

2. Instalar dependencias:
npm install

3. Levantar la aplicación:
ng serve

4. Abrir en el navegador:
http://localhost:4200


5. Uso del componente Test
Rellenar los campos Name y Description.
Pulsar ENVIAR.

Si los campos están vacíos, aparecerán mensajes de validación.
La API devolverá un JSON, que se mostrará debajo del formulario.
Se mostrará un snackbar indicando éxito o error.
Puedes cambiar el idioma pulsando los botones ES / EN.

6. Traducción con Transloco

Las traducciones se encuentran en:
public/i18n/es.json
public/i18n/en.json
Ejemplo de clave usada para snackbar:

{
  "snack-success": "Tu formulario ha sido enviado con éxito",
  "snack-failure": "Ha habido un error a la hora de enviar los datos a la API",
  "send": "ENVIAR",
  "close": "Cerrar"
}

Notas adicionales:
El campo description permite ocultar/mostrar el texto como contraseña.
Se ha aplicado flexbox para centrar el formulario y hacer la interfaz responsive.
Se ha hecho uso de ramas y commits frecuentes al subir a GitHub, incluyendo una rama principal para ahcer merge o pull request y la de desarrollo feature/test.
La respuesta de la API se ha guardado manualmente en apirequest.json

Autor
Saúl González Pérez - Desarrollador Web Junior
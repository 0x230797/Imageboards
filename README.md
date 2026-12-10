# Tablón

Directorio estático sencillo en español para descubrir software de imageboards, textboards y otros tablones. Inspirado en el formato de catálogo de [overscript](https://github.com/Tanami/overscript), con diseño y código propios.

## Agregar un proyecto

```json
{
  "name": "Nombre del proyecto",
  "version": "1.0.0",
  "downloadFile": "nombre-del-archivo.zip",
  "author": "Nombre o alias de quien lo creó",
  "authorUrl": "https://ejemplo.com/perfil",
  "url": "https://ejemplo.com/proyecto",
  "type": "Imageboard",
  "language": "PHP",
  "created": "2024",
  "status": "Actividad por verificar",
  "lastReviewed": "",
  "documentationUrl": "",
  "developerDemo": {
    "name": "Demo del desarrollador",
    "url": "https://ejemplo.com",
    "tipo": "Desarrollador",
    "responsable": "Nombre del desarrollador",
    "lastChecked": "DD/MM/AAAA"
  },
  "demos": [
    {
      "name": "Instancia comunitaria",
      "url": "https://ejemplo.com",
      "tipo": "Comunidad",
      "responsable": "Nombre de la comunidad",
      "lastChecked": "DD/MM/AAAAA"
    }
  ],
  "requirements": "Por verificar",
  "thumbnail": "images/thumbs/nombre.png",
  "screenshot": "images/full/nombre.png",
  "description": "Descripción breve del proyecto."
}
```
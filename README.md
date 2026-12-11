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
    "lastReviewed": "DD/MM/AAAA",
    "documentationUrl": "https://ejemplo.com/documentacion",
    "developerDemo": {
        "name": "Demo del desarrollador",
        "url": "https://ejemplo.com",
        "lastChecked": "DD/MM/AAAA"
    },
    "demos": [
        {
            "name": "Instancia comunitaria",
            "url": "https://ejemplo.com",
            "lastChecked": "DD/MM/AAAAA"
        }
    ],
    "requirements": "Por verificar",
    "thumbnail": "images/thumbs/nombre.webp",
    "screenshot": "images/full/nombre.webp",
    "description": "Descripción breve del proyecto."
}
```
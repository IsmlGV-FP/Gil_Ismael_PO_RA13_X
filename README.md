# Prueba Objetiva DI · 1.er trimestre · Proyecto base

Proyecto Ionic 8 + Angular 19 (componentes standalone) para la parte práctica de la prueba (RA1 y RA3).

## Arranque

```bash
ionic serve        # o: npm start
```

| Ruta | Ejercicio |
| --- | --- |
| http://localhost:8100/reserva | B1 · Formulario de reserva (RA1) |
| http://localhost:8100/catalogo | B2 · La creas tú en B2.1 (RA3) |

## Dónde está cada cosa

| Fichero o carpeta | Ejercicio |
| --- | --- |
| `src/app/reserva/` | B1: código exportado de Figma que hay que analizar y rehacer |
| `src/app/services/salas.service.ts` | B1: salas y aforos |
| `src/app/components/` | B2: aquí se genera `boton-confirmacion` |
| `respuestas.md` | Respuestas escritas de todos los epígrafes |

## Comandos útiles

```bash
npm run test:ci    # pruebas unitarias en Chrome sin ventana
npm run compodoc   # documentación en ./documentation
```

## Entrega

1. `git commit` al terminar B1 y B2.
2. Comprime la carpeta **sin `node_modules`** como `Apellido_Nombre_PO_RA13.zip` y súbela a Classroom.

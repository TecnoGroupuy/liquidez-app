# Liquidez

Landing (Next.js + Tailwind) lista para correr local y deployar en Netlify como sitio estatico.

## Levantar en local

```powershell
cd c:\Proyectos\liquidez-app
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Deploy en Netlify

El proyecto esta configurado con `output: "export"`, genera el build estatico en `out/`.

- Build command: `npm run build`
- Publish directory: `out`

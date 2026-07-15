# Exportar LogiLab a iOS con Capacitor

Este proyecto ya incluye la configuración de Capacitor (`capacitor.config.ts`,
`@capacitor/core`, `@capacitor/ios`, `@capacitor/cli`). Para generar el `.ipa`
necesitas una **Mac con Xcode 15+** y una cuenta de Apple Developer.

## 1. Clonar y preparar el proyecto en tu Mac

```bash
git clone <URL_DE_TU_REPO_DE_LOVABLE>
cd <carpeta-del-proyecto>
npm install          # o bun install / pnpm install
```

> Nota: el proyecto usa TanStack Start (SSR). Para empaquetar como app nativa
> Capacitor necesita los archivos estáticos del cliente que Vite genera en
> `dist/client/`.

## 2. Construir el bundle web

```bash
npm run build
```

Esto crea `dist/client/` con `index.html`, JS, CSS y assets — que es lo que
Capacitor empaqueta dentro de la app iOS.

## 3. Añadir la plataforma iOS (solo la primera vez)

```bash
npx cap add ios
```

Esto crea la carpeta `ios/` con el proyecto Xcode nativo.

## 4. Sincronizar los archivos web al proyecto nativo

Cada vez que cambies el código web:

```bash
npm run build
npx cap sync ios
```

## 5. Abrir en Xcode

```bash
npx cap open ios
```

Se abrirá `ios/App/App.xcworkspace` en Xcode. Dentro de Xcode:

1. Selecciona el target **App**.
2. En **Signing & Capabilities**, elige tu **Team** (Apple Developer).
3. Cambia el **Bundle Identifier** si `app.lovable.logilab` ya está tomado.
4. Elige un dispositivo físico o simulador y pulsa **Run** (▶) para probar.

## 6. Generar el archivo `.ipa`

En Xcode:

1. Cambia el destino a **Any iOS Device (arm64)**.
2. Menú **Product → Archive**.
3. Cuando termine, se abre **Organizer**.
4. Pulsa **Distribute App** y elige el método:
   - **App Store Connect** para subir a TestFlight / App Store.
   - **Ad Hoc** o **Development** para exportar un `.ipa` local.
5. Sigue el asistente; al final obtendrás el `.ipa` en la carpeta que elijas.

## Iconos e imagen de arranque

Reemplaza los assets en:

- `ios/App/App/Assets.xcassets/AppIcon.appiconset/`
- `ios/App/App/Assets.xcassets/Splash.imageset/`

Puedes usar [`@capacitor/assets`](https://github.com/ionic-team/capacitor-assets)
para generarlos automáticamente desde un logo:

```bash
npm i -D @capacitor/assets
npx capacitor-assets generate --ios
```

## Desarrollo con hot-reload (opcional)

Descomenta el bloque `server.url` en `capacitor.config.ts` apuntando a tu
preview de Lovable para que la app iOS cargue el sitio en vivo mientras
desarrollas. Recuerda comentarlo antes de generar el `.ipa` de producción.

## Requisitos

- macOS con Xcode 15+
- CocoaPods (`sudo gem install cocoapods` o `brew install cocoapods`)
- Cuenta de Apple Developer ($99/año) para distribuir en App Store o TestFlight

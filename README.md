# qa-automation-playwright

Proyecto de pruebas funcionales de interfaz con Playwright sobre
[SauceDemo](https://www.saucedemo.com/).

## Tecnologías

- Node.js y npm
- TypeScript
- Playwright Test
- Chromium y Firefox

## Requisitos

- Node.js 20 o superior (incluye npm).
- Git, para clonar el repositorio.

## Instalación

Cloná el repositorio y entrá en la carpeta del proyecto:

```bash
git clone https://github.com/MicharleiaNascimento/qa-automation-playwright.git
cd qa-automation-playwright
```

Instalá las dependencias del proyecto:

```bash
npm install
```

Instalá los navegadores utilizados por las pruebas:

```bash
npx playwright install chromium firefox
```

## Ejecutar las pruebas

Para ejecutar todas las pruebas en Chromium y Firefox:

```bash
npx playwright test
```

Para ejecutar las pruebas mostrando las ventanas del navegador:

```bash
npx playwright test --headed
```

Para ejecutar un archivo o escenario de forma individual:

```bash
npx playwright test tests/saucedemo.spec.ts
npx playwright test -g "shows the SauceDemo login form"
```

## Pruebas incluidas

- `tests/sanity.spec.ts`: comprueba que se muestren el campo `Username` y el
  botón `Login`.
- `tests/saucedemo.spec.ts`: verifica el inicio de sesión válido, el mensaje de
  error ante credenciales inválidas y la incorporación de un producto al
  carrito.

Cada prueba navega a SauceDemo de manera independiente. Los flujos que requieren
inicio de sesión usan la cuenta de demostración pública `standard_user` /
`secret_sauce`; no se requieren credenciales personales ni configuración
adicional.

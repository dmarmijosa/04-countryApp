# Country App

Angular 21 con TypeScript 5.9. Usa Node.js 22.12+ (rama 22) o Node.js 24 LTS.

`npm ci` instala las dependencias; `npm run build` genera el sitio y `npm test -- --watch=false --browsers=ChromeHeadless` ejecuta las pruebas con Chrome/Chromium.

**Límite conocido:** la búsqueda sigue apuntando a la API retirada de REST Countries v3.1. Esta actualización restaura la instalación y la compilación, pero no sustituye la fuente de datos. No añadas claves de API a una app que se ejecuta en el navegador.

Originally, this project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.0.9.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

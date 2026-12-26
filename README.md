# Profile Project

A frontend-only personal profile website built with Angular, focusing on responsive design, reusable components, and modern Angular features.

## Features

- Angular components built with **Signals**.
- Fully **responsive design**.
- Contact form implemented using **Angular Signal Forms** and [Web3Forms](https://web3forms.com/) for email delivery.
- **hCaptcha** integration to help prevent automated form submissions.
- Pages:
    - `Home`
    - `About`
    - `CV`
    - `Certificates`
    - `Contact`
- About page presenting personal and technical information through expandable **Accordion** sections.
- Reusable **Carousel component** for displaying content and visual elements.
- Certificate gallery displaying certificate cards. Selecting a certificate uses Angular's dynamic component loading (`loadComponent`) to lazy-load the `CertView` component, which displays the full PDF certificate.
- Reusable **NavBar component** providing consistent navigation across the application.
- Designed with **reusability, maintainability, and extensibility** in mind.

## Environment

The contact form requires a Web3Forms access key.

Set your `web3FormKey` in:

```text
src/shared/environment.ts
```

The Web3Forms access key is designed for frontend use and can therefore be publicly exposed.

## Angular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version **22.3.0**.

## Development Server

To start a local development server, run:

```bash
ng serve
```

Then open `http://localhost:4200/` in your browser.

The application automatically reloads whenever source files are modified.

## Build

To build the project for production:

```bash
ng build
```

The compiled application will be placed in the `dist/` directory.

## Testing with Vitest

The project includes component tests using **Vitest**, covering component functionality, features, and UI elements.

To run the tests:

```bash
ng test
```

Single, specific to component test, no watch mode

```bash
ng test --include="**/<element>.spec.ts>" --no-watch
```

All test in current element's dir

```bash
ng test --filter="^<Component name>"
```

## Additional Installation Information

The contact form uses `ng-hcaptcha` for hCaptcha integration.

Install the package:

```bash
npm install --save ng-hcaptcha
```

If prompted to approve installation scripts for dependencies, run the corresponding commands:

```bash
npm install-scripts approve @parcel/watcher@2.6.0
npm install-scripts approve esbuild@0.28.2
npm install-scripts approve lmdb@3.5.9
npm install-scripts approve msgpackr-extract@3.0.7
```

## Deployed on the free tier at `Vercel`

Added Analytics

```bash
// main.ts
import { inject } from '@vercel/analytics';

inject();
```

## Project Status

The project serves as a practical exploration of modern Angular features, reusable components, responsive UI, and frontend-only solutions, while keeping the application suitable for further development and extension.

## ng analytics

currently enabled analytics for `Angular`
to disable:
```bash
ng analytics disable
```

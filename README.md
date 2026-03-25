# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

1. Had to use vite proxy to get around CORS issues with the NASA API. See `vite.config.js` for details.
2. Added a `normalize` function to clean up the data from the API and make it easier to work with. See `src/utils/normalize.js` for details.
3. Added a `MapView` component to display the meteorite landings on a map. See `src/components/MapView.jsx` for details.
4. Added a `TimeControls` component to allow the user to filter the meteorite landings by year. See `src/components/TimeControls.jsx` for details.
5. Added an `Insights` component to display some basic insights about the meteorite landings. See `src/components/Insights.jsx` for details.
6. Updated the `App` component to fetch the data from the API, normalize it, and pass it down to the child components. See `src/App.jsx` for details.
7. JSON request not working so added a `data.json` file with the data from the API and updated the `App` component to fetch from that file instead. See `src/data/meteorites.json` for details.

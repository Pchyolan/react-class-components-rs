import React from 'react';

import ReactDOM from 'react-dom/client';

import {
  BrowserRouter,
  Route,
  Routes,
} from 'react-router-dom';

import App from './App';

import ErrorBoundary from './components/ErrorBoundary';

import AboutPage from './pages/AboutPage';

import DetailsPage from './pages/DetailsPage';

import NotFoundPage from './pages/NotFoundPage';

import { ThemeProvider } from './context/ThemeContext';


ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<App />}>
              <Route
                path="details/:id"
                element={<DetailsPage />}
              />
            </Route>

            <Route
              path="/about"
              element={<AboutPage />}
            />

            <Route
              path="*"
              element={<NotFoundPage />}
            />
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
import { lazy } from 'react';
import { createHashRouter } from 'react-router-dom';
import { Layout } from './Layout';
import { ROUTES } from './routes';

const WelcomePage = lazy(() => import('../pages/WelcomePage'));
const MenuPage = lazy(() => import('../pages/MenuPage'));
const RefugioPage = lazy(() => import('../pages/RefugioPage'));
const PoetPage = lazy(() => import('../pages/PoetPage'));
const MusicPage = lazy(() => import('../pages/MusicPage'));
const GalleryPage = lazy(() => import('../pages/GalleryPage'));
const ReasonsPage = lazy(() => import('../pages/ReasonsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: ROUTES.welcome.path, element: <WelcomePage /> },
      { path: ROUTES.menu.path, element: <MenuPage /> },
      { path: ROUTES.refugio.path, element: <RefugioPage /> },
      { path: ROUTES.poet.path, element: <PoetPage /> },
      { path: ROUTES.music.path, element: <MusicPage /> },
      { path: ROUTES.gallery.path, element: <GalleryPage /> },
      { path: ROUTES.reasons.path, element: <ReasonsPage /> },
      // Alias compatibles con los hashes antiguos (#menu, #letter, etc.)
      { path: '/welcome', element: <WelcomePage /> },
      { path: '/menu', element: <MenuPage /> },
      { path: '/letter', element: <PoetPage /> },
      { path: '/poet', element: <PoetPage /> },
      { path: '/music', element: <MusicPage /> },
      { path: '/gallery', element: <GalleryPage /> },
      { path: '/reasons', element: <ReasonsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

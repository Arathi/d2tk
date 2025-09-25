import { Navigate, type RouteObject } from 'react-router';
import Root from './pages/Root';
import BasePage from './pages/item/Base';
import CraftedPage from './pages/item/Crafted';
import MagicPage from './pages/item/Magic';
import RarePage from './pages/item/Rare';
import RunePage from './pages/item/Rune';
import RunewordsPage from './pages/item/Runewords';
import SetPage from './pages/item/Set';
import UniquePage from './pages/item/Unique';

const routes: RouteObject[] = [
  {
    path: '',
    element: <Root />,
    children: [
      {
        index: true,
        element: <Navigate to="item/base" />,
      },
      {
        path: 'item',
        children: [
          {
            index: true,
            element: <Navigate to="base" />,
          },
          {
            path: 'base',
            element: <BasePage />,
          },
          {
            path: 'magic',
            element: <MagicPage />,
          },
          {
            path: 'rare',
            element: <RarePage />,
          },
          {
            path: 'set',
            element: <SetPage />,
          },
          {
            path: 'unique',
            element: <UniquePage />,
          },
          {
            path: 'rune',
            element: <RunePage />,
          },
          {
            path: 'runewords',
            element: <RunewordsPage />,
          },
          {
            path: 'crafted',
            element: <CraftedPage />,
          },
        ],
      },
    ],
  },
];

export default routes;

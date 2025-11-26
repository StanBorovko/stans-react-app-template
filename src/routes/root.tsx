import {createBrowserRouter} from 'react-router';
import LoginRoutes from './LoginRoutes.tsx';
import MainRoutes from './MainRoutes.tsx';

export const root = createBrowserRouter([LoginRoutes, MainRoutes]);

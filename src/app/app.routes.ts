import { Routes } from '@angular/router';
import { USER_ROUTES } from './Features/Users/user/user.routes';
import { DOC_ROUTES } from './Features/Documentos/documento/documento.routes';
import { DASHBOARD_ROUTES } from './Features/DashBoard/dash-board/dashBoard.routes';

export const routes: Routes = [
    {
        path: 'users',
        children: USER_ROUTES
    },
    {
        path: 'documentos',
        children: DOC_ROUTES
    },
    {
        path: 'dashBoard',
        children: DASHBOARD_ROUTES
    },
    {
        path: '',
        redirectTo: '/auth/login',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        loadChildren: () =>
            import('./Features/Auth/auth/auth.routes').then(m => m.authRoutes)
    },
];

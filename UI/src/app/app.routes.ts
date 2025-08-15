import { Routes } from '@angular/router';
import { PageNotFound } from './page-not-found/page-not-found';
import { Maintenance } from './maintenance/maintenance';
import { ViewData } from './view-data/view-data';

export const routes: Routes = [
    {path: 'maintenance', component: Maintenance},
    {path: 'view', component: ViewData},
    {path: '', redirectTo: 'maintenance', pathMatch: 'full'},
    {path: '**', component: PageNotFound},
];

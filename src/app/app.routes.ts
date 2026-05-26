import { Routes } from '@angular/router';
import { ProductoComponent } from './components/producto/producto';
import { Home } from './components/home/home';
import { ProductoForm } from './components/producto-form/producto-form';
import { Traductor } from './components/traductor/traductor';

export const routes: Routes = [
    {path: 'producto', component: ProductoComponent},
    {path: 'home', component: Home},
    {path: 'producto-form/:id', component: ProductoForm},
    {path: 'traductor', component: Traductor},
];

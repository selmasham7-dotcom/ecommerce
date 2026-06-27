import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { Contact } from './pages/contact/contact';
import { Info } from './pages/info/info';

export const routes: Routes = [
    {
        path:'',component:Home
    },
    {
        path:'product',component:Product
    },
    {
        path:'info/:id',component:Info
    },
    {
        path:'contact',component:Contact
    }
];

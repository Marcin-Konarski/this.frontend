import { Routes } from '@angular/router';

import { HomePage } from './pages/homePage/home';
import { LoginPage } from './pages/loginPage/login';
import { RegisterPage } from './pages/register/register';
import { NotFoundPage } from './pages/notFoundPage/notFound';



export const routes: Routes = [
    {path: '', component: HomePage, title: 'Frontend'},
    {path: 'home', component: HomePage, title: 'Home'},
    {path: 'login', component: LoginPage, title: 'Login'},
    {path: 'register', component: RegisterPage, title: 'Register'},
    {path: '**', component: NotFoundPage, title: 'Not Found'},
];

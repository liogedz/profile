import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cv } from './pages/cv/cv';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  {path:'', component: Home},
  {path:'about', component: About},
  {path:'cv', component: Cv},
  {path:'contact', component: Contact},

//fallback
{path:'**',redirectTo:''},
];

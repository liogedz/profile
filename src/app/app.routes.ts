import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Cv } from '../cv/cv';
import { About } from '../about/about';
import { Contact } from '../contact/contact';

export const routes: Routes = [
  {path:'', component: Home},
  {path:'about', component: About},
  {path:'cv', component: Cv},
  {path:'contact', component: Contact},

//fallback
{path:'**',redirectTo:''},
];

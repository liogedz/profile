import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Cv } from '../cv/cv';
import { About } from '../about/about';
import { Contact } from '../contact/contact';
import { Certs } from '../certs/certs';

export const routes: Routes = [
  {path:'', component: Home},
  {path:'about', component: About},
  {path:'cv', component: Cv},
  {path:'contact', component: Contact},
  {path:'certs', component: Certs},
  {path:'certs/view/:id',
  loadComponent:()=>import('../certs/cert-view/cert-view')
    .then(m=>m.CertView)
    },

//fallback
{path:'**',redirectTo:''},
];

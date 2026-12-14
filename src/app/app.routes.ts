import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Cv } from '../cv/cv';
import { About } from '../about/about';
import { Contact } from '../contact/contact';
import { Certs } from '../certs/certs';
import{ROUTES} from '../shared/routes';

export const routes: Routes = [
  { path: ROUTES.home, component: Home },
  { path: ROUTES.about, component: About },
  { path: ROUTES.resume, component: Cv },
  { path: ROUTES.contact, component: Contact },
  { path: ROUTES.certificates, component: Certs },
  {
    path: ROUTES.dynamic,
    loadComponent: () => import('../certs/cert-view/cert-view').then((m) => m.CertView),
  },

  //fallback
  { path: '**', redirectTo: '' },
];

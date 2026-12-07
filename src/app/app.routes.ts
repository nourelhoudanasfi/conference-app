import { Routes } from '@angular/router';
import { Friends } from './components/friends/friends';
import { Profil } from './components/profil/profil';
import { Notifications } from './components/notifications/notifications';
import { ConferenceList } from './components/conference-list/conference-list';
import { ConferenceDetails } from './components/conference-details/conference-details';
import { ErrorPage } from './components/error-page/error-page';
import { Inscription } from './components/inscription/inscription';

export const routes: Routes = [
  { path: '', redirectTo: '/conferences', pathMatch: 'full' },
  { path: 'profil', component: Profil },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notifications },
  {
    path: 'conferences',
    component: ConferenceList,
    children: [{ path: 'inscription/:id', component: Inscription }],
  },
  { path: 'conferences/:id', component: ConferenceDetails },

  {path: 'admin',
     loadComponent: () => import('./components/add-conf/add-conf').then(m => m.AddConf)
  },
  { path: '**', component: ErrorPage },
];
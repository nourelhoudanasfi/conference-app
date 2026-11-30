import { Routes } from '@angular/router';
import { UnderConstruction } from './pages/under-construction';
import { Friends } from './components/friends/friends';
import { Profil } from './components/profil/profil';
import { Notifications } from './components/notifications/notifications';
import { ConferenceList } from './components/conference-list/conference-list';
import { ConferenceDetails } from './components/conference-details/conference-details';
import { ErrorPage } from './components/error-page/error-page';

export const routes: Routes = [
  { path: '', redirectTo: '/conferences', pathMatch: 'full' },
  { path: 'error', component: ErrorPage },
  { path: 'profil', component: Profil },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notifications },
  { path: 'conferences', component: ConferenceList },
  { path: 'conferences/:id', component: ConferenceDetails },
  { path: '**', component: UnderConstruction },
];
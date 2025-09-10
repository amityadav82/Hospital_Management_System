import { Routes } from '@angular/router';
import { Admindash } from './components/admindash/admindash';
import { Appointmentcomponent } from './components/appointmentcomponent/appointmentcomponent';
import { Createappointment } from './components/createappointment/createappointment';
import { WelcomepageComponent } from './components/Dashboards/welcome.component/welcome.component';

export const routes: Routes = [
  { path: 'admindash', component: Admindash },
  { path: 'appointmentlist', component: Appointmentcomponent },
  { path: 'addappointment', component: Createappointment },
  {path: 'welcomedash',component:WelcomepageComponent},
  { path: '', redirectTo: '/admindash', pathMatch: 'full' }
];

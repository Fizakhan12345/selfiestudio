import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Gallery } from './components/gallery/gallery';
import { Services } from './components/services/services';
import { Contact } from './components/contact/contact';

export const routes: Routes  = [
  { path: '', component: Home },
  { path: 'gallery', component: Gallery },
  { path: 'services', component: Services },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
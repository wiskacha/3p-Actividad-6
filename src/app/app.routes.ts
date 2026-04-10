import { Routes } from '@angular/router';
import { ComponenteNegocios } from './componente-negocios/componente-negocios';
import { ComponenteItem } from './componente-item/componente-item';
export const routes: Routes = [
  { path: 'negocios', component: ComponenteNegocios },
  { path: 'lista-items', component: ComponenteItem },
];

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ChefComponent } from './chef/chef.component';

export const routes: Routes = [
    {path : '', component : HomeComponent},
    {path : 'home', component : HomeComponent},
    {path : 'chef', component : ChefComponent},

];

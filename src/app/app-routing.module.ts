import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { SigninComponent } from './signin/signin.component';
import { SignoutComponent } from './signout/signout.component';
import { PagenotComponent } from './pagenot/pagenot.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:'signin',component:SigninComponent},
  {path:'signout',component:SignoutComponent},
  {path:'**',component:PagenotComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

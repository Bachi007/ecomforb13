import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddproductsComponent } from './components/addproducts/addproducts.component';
import { ViewportScroller } from '@angular/common';
import { ViewproductsComponent } from './components/viewproducts/viewproducts.component';
import { ManageComponent } from './components/manage/manage.component';

const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'admin',component:DashboardComponent,
    children:[
      {path:'add',component:AddproductsComponent},
      {path:'view',component:ViewproductsComponent},
      {path:'manage',component:ManageComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

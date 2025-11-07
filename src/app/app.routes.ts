import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApprovisionnementListComponent } from '.';
import { ApprovisionnementFormComponent } from './components/approvisionnement-form/approvisionnement-form.component';

const routes: Routes = [
  { path: '', component: ApprovisionnementListComponent },
  { path: 'form', component: ApprovisionnementFormComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app';
import { ApprovisionnementListComponent } from './approvisionnement-list';
import { ApprovisionnementFormComponent } from './components/approvisionnement-form/approvisionnement-form.component';

@NgModule({
  declarations: [
    AppComponent,
    ApprovisionnementListComponent,
    ApprovisionnementFormComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

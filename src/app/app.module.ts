import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ChildOneComponent } from './shared/component/child-one/child-one.component';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import { PostDashboardComponent } from './shared/component/post-dashboard/post-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    ChildOneComponent,
    PostCardComponent,
    PostDashboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatIconModule} from '@angular/material/icon'
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {HttpClientModule} from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from './navbar/navbar.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotComponent } from './pagenot/pagenot.component';
import { FooterComponent } from './footer/footer.component';
import { CardsComponent } from './cards/cards.component';
import { CardComponent } from './card/card.component';
import { BannerComponent } from './banner/banner.component';
import { SilderComponent } from './silder/silder.component';
import { SigninComponent } from './signin/signin.component';
import { SignoutComponent } from './signout/signout.component';
import { ServiceComponent } from './service/service.component';
import { FeaturesComponent } from './features/features.component';
import { IntroductionComponent } from './introduction/introduction.component';
import { ContactComponent } from './contact/contact.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HexagonCardComponent } from './hexagon-card/hexagon-card.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    WelcomeComponent,
    PagenotComponent,
    FooterComponent,
    CardsComponent,
    CardComponent,
    BannerComponent,
    SilderComponent,
    SigninComponent,
    SignoutComponent,
    ServiceComponent,
    FeaturesComponent,
    IntroductionComponent,
    ContactComponent,
    HexagonCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    MatIconModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]

})
export class AppModule { }

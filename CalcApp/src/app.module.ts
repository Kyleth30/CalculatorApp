import { NgModule } from '@angular/core';
import { HeaderComponent } from './app/header/header.component';
import { AppComponent } from './app/app.component';
import { BrowserModule } from '@angular/platform-browser';
import { InputComponent } from './app/input/input.component';
import { FormsModule } from '@angular/forms';
import { InvestmentResultsComponent } from './app/investment-results/investment-results.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    InputComponent,
    InvestmentResultsComponent,
  ],
  imports: [BrowserModule, FormsModule, CommonModule],
  //   exports: [FormsModule],
  bootstrap: [AppComponent, CommonModule],
})
export class AppModule {}

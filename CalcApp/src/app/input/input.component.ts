import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-input',
  standalone: false,
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {
  @Output() calculate = new EventEmitter<{
    initialInvestment: number;
    duration: number;
    expectedReturn: number;
    annualInvestment: number;
  }>();

  enteredInitial = '0';
  enteredAnnual = '0';
  enteredExpectedReturn = '5';
  enteredDuration = '5';

  onSubmit() {
    this.calculate.emit({
      initialInvestment: +this.enteredInitial,
      duration: +this.enteredDuration,
      expectedReturn: +this.enteredExpectedReturn,
      annualInvestment: +this.enteredAnnual,
    });
  }
}

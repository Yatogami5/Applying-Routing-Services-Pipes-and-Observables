import {
  AsyncPipe,
  DatePipe,
  UpperCasePipe,
  LowerCasePipe,
  CurrencyPipe,
  SlicePipe,
  DecimalPipe,
  PercentPipe,
  JsonPipe,
  TitleCasePipe
} from '@angular/common';
import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [
    DatePipe, AsyncPipe, UpperCasePipe, LowerCasePipe,
    CurrencyPipe, SlicePipe, DecimalPipe,
    PercentPipe, JsonPipe, TitleCasePipe
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  // Figure 1 & 2
  presentDate = new Date();

  // Figure 4: Observable for AsyncPipe
  time$ = interval(1000).pipe(map(() => new Date()));

  // Figure 5: Currency Data
  price: number = 20000;

  // Figure 6: SlicePipe Data
  Fruits = ["Apple", "Orange", "Grapes", "Mango", "Kiwi", "Pomegranate"];

  // Figure 7: DecimalPipe Data
  decimalNum1: number = 8.7589623;
  decimalNum2: number = 5.43;

  // Additional Pipes
  myPercent: number = 0.8574;
  jsonObject = { id: 'iPhone-15', status: 'Online', battery: '98%' };
  titleText: string = 'glassmorphism is beautiful';
}

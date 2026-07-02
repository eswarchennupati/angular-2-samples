import {Component} from '@angular/core';
import {Subject} from 'rxjs/Subject';

declare var pendo: any;

@Component({
  template:`
    <h3>Click three numbers to add</h3>
    <div (click)="add(number)" class="box" *ngFor="let number of numbers">{{number}}</div>
    <div class="sum" *ngIf="showSum">SUM: {{calculation.sum}}</div>
  `
})
export class RxJsBuffering{
  numbers = [1,2,3,4,5];
  sum = new Subject<number>();
  series;
  calculation = {};
  showSum = false;

  add(number){
    this.sum.next(number);
  }

  ngOnInit(){
    this.series = this.sum
                  .asObservable()
                  .do(a => this.showSum = false)
                  .bufferCount(3)
                  .subscribe(res => {
                             const sum = res.reduce((a,b) => a + b);
                             this.calculation = {sum: sum};
                             this.showSum = true;
                             if (typeof pendo !== 'undefined') {
                                 pendo.track("rxjs_buffer_sum_calculated", {
                                     sum: sum,
                                     bufferSize: 3
                                 });
                             }
                  });
  }

}
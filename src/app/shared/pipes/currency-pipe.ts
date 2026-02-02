import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currency'
})
export class CurrencyPipe implements PipeTransform {

  transform(value: number | null): string {
      if (value === null) return '₹0';
      return `₹${value.toFixed(2)}`;
  }
}

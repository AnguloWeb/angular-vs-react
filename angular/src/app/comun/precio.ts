import { Pipe, PipeTransform } from '@angular/core';

const formato = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

@Pipe({ name: 'precio' })
export class PrecioPipe implements PipeTransform {
  transform(valor: number) {
    return formato.format(valor);
  }
}

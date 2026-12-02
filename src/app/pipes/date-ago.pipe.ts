import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateAgo',
  standalone: false
})
export class DateAgoPipe implements PipeTransform {
  transform(value: string): string {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    const seconds = Math.floor((+new Date() - +date) / 1000);
    if (seconds < 29) {
      return 'Juste maintenant';
    }

    const intervals: [number, string][] = [
      [31536000, 'année'],
      [2592000, 'mois'],
      [604800, 'semaine'],
      [86400, 'jour'],
      [3600, 'heure'],
      [60, 'minute'],
      [1, 'seconde']
    ];

    for (const [interval, unit] of intervals) {
      const count = Math.floor(seconds / interval);
      if (count > 0) {
        const plural = count > 1 && unit !== 'mois' ? 's' : '';
        return `Avant ${count} ${unit}${plural}`;
      }
    }

    return value;
  }
}

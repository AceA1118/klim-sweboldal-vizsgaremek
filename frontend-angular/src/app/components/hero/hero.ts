import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  stats = [
    { value: '500+', label: 'Elégedett ügyfél' },
    { value: '12 év', label: 'Tapasztalat' },
    { value: '24/7', label: 'Ügyfélszolgálat' },
    { value: '98%', label: 'Pozitív értékelés' },
  ];
}
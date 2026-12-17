import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { CallToAction } from '../../components/call-to-action/call-to-action';

@Component({
  selector: 'app-home',
  imports: [Hero, Services, CallToAction],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
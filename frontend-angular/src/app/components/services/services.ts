import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  services = [
    {
      icon: '❄',
      title: 'Klíma telepítés',
      desc: 'Profi beltéri és kültéri egység beszerelése, csővezetékek fektetésével.',
    },
    {
      icon: '✔',
      title: 'Klíma tisztítás',
      desc: 'Éves karbantartás és mélytisztítás professzionális eszközökkel.',
    },
    {
      icon: '🔧',
      title: 'Szervizelés',
      desc: 'Gyors hibaelhárítás, alkatrészcsere és garancia javítás.',
    },
    {
      icon: '💬',
      title: 'Tanácsadás',
      desc: 'Ingyenes helyszíni felmérés és testre szabott ajánlat.',
    },
  ];
}
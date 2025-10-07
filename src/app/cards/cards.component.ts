import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.css']
})
export class CardsComponent {

  images=[
    {
      src:'assets/banner1.png',
      alt:'logo',
      title:'Lorem, ipsum dolor.'
    }
  ]
}

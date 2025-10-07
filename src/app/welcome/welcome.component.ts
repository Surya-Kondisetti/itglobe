import { Component } from '@angular/core';
import {gsap} from 'gsap'
@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent {
  // ngOnInit() {
  //   gsap.utils.toArray('.banner-section').forEach((section: any) => {
  //     ScrollTrigger.create({
  //       trigger: section,
  //       start: "top top",
  //       pin: true,
  //       pinSpacing: false,
  //       scrub: true
  //     });
  //   });
  // }
}

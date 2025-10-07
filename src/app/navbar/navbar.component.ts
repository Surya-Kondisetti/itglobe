import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  navbar={
    Logo:'IT-GLOBE'
  }
  isSearchActive = false;


  toggleSearchInput(): void {
    this.isSearchActive = !this.isSearchActive;
  }

  isScrolled = false;

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }
}

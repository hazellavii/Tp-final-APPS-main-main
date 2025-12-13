import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',  
  imports: [RouterLink] 
})
export class HeaderComponent {
openModal: any;
menuOpen: any;
closeModal: any;
modalOpen: any;
// bajando
toggleMenu() {
throw new Error('Method not implemented.');
}

  lastScrollTop = 0;
hideStatusBar = false;

@HostListener('window:scroll', [])
onScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (scrollTop > this.lastScrollTop && scrollTop > 50) {
    // bajando
    this.hideStatusBar = true;
  } else {
    // subiendo
    this.hideStatusBar = false;
  }

  this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}
}






  

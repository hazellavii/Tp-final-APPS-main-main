import { CommonModule } from '@angular/common';
import { Component, HostListener, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-header-menu',
  standalone: true,
  templateUrl: './header-menu.html',
  styleUrl: './header-menu.css',  
  imports: [CommonModule, RouterLink] 
})
export class HeaderMenu {

  @Input() restaurant: any; 

  menuOpen = false;
  modalOpen = false;

  constructor(private router: Router) {}

  goHome(){
    this.router.navigate([''])
  }

  // ---------- MENÚ ----------
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }


  // ---------- MODAL ----------
  openModal(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
  }

  // ---------- SCROLL ----------
  lastScrollTop = 0;
  hideStatusBar = false;

  @HostListener('window:scroll', [])
  onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    if (scrollTop > this.lastScrollTop && scrollTop > 50) {
      this.hideStatusBar = true;
    } else {
      this.hideStatusBar = false;
    }

    this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }
}






  

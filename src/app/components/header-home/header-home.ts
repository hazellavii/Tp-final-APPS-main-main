import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-header-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './header-home.html',
  styleUrl: './header-home.scss',
})
export class HeaderHome {
  menuOpen = false;

  toggleMenu(){
    this.menuOpen = !this.menuOpen;
  }
}

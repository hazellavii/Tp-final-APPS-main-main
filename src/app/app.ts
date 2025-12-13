import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header-component/header-component';
import { FooterComponent } from './components/footer-component/footer-component';
import { RouterModule } from '@angular/router';
import { MenuPage } from './pages/restaurant-menu-page/restaurant-menu-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, RouterModule, MenuPage],
  templateUrl: './app.html',  
  styleUrls: ['./app.scss'],   
})
export class App {}



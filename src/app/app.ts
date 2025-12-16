import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderMenu } from './components/header-menu/header-menu';
import { FooterComponent } from './components/footer-component/footer-component';
import { RouterModule } from '@angular/router';
import { MenuPage } from './pages/restaurant-menu-page/restaurant-menu-page';
import { HeaderHome } from './components/header-home/header-home';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterComponent, RouterModule, MenuPage, HeaderHome],
  templateUrl: './app.html',  
  styleUrls: ['./app.scss'],   
})
export class App {}



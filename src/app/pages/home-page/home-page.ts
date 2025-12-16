import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderHome } from '../../components/header-home/header-home';

@Component({
  standalone: true,
  selector: 'app-home-page',
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.scss'],
  imports: [CommonModule, RouterModule, HeaderHome],
})
export class HomePage {

  restaurants = [
    { id: 1, name: 'CaPrEx', image: '/caprex.jpeg' },
    { id: 2, name: 'Filippas', image: '/filippas.jpeg' },
    { id: 3, name: 'McDonald' , image: '/mcdonald.jpeg'},
    { id: 4, name: 'MLCalentitas', image: '/medialunas.jpeg' },
    { id: 5, name: 'Burger King', image: '/bk.jpeg' },
    { id: 6, name: 'Sushi Club' , image: '/sushiclub.jpeg'},
  ];

}
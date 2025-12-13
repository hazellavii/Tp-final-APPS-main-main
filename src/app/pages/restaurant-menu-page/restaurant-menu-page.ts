import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { HeaderComponent } from "../../components/header-component/header-component";

@Component({
  standalone: true,
  selector: 'app-menu-page',
  templateUrl: './restaurant-menu-page.html',
  styleUrls: ['./restaurant-menu-page.scss'],
  imports: [NgFor, NgIf, HeaderComponent]
})
export class MenuPage {

  selectedDish: any = null;

  dishes = [
    {
      name: 'food 1',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    {
      name: 'food 2',
      price: 2800,
      image: 'assets/burger.jpg',
      sizes: [
        { label: 'Simple', price: 2800 },
        { label: 'Doble', price: 3500 }
      ]
    },
    {
      name: 'food 3',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    {
      name: 'food 4',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    {
      name: 'food 5',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    {
      name: 'food 6',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    {
      name: 'food 7',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    {
      name: 'food 8',
      price: 3500,
      image: 'assets/pizza.jpg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
  ];

  openDish(dish: any): void {
    this.selectedDish = dish;
  }

  closeDish(): void {
    this.selectedDish = null;
  }
}


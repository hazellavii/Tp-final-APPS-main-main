import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RESTAURANTS } from '../../data/restaurants';
import { PRODUCTS } from '../../data/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-restaurant-menu-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './restaurant-menu-page.html',
})
export class RestaurantMenuPage {
  restaurant: any;
  products: any[] = [];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.restaurant = RESTAURANTS.find(r => r.id === id);
    this.products = PRODUCTS.filter(p => p.restaurantId === id);
  }
}


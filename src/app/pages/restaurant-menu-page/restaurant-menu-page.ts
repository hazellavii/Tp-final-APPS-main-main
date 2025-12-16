import { Component } from '@angular/core';
import { NgIf, NgFor, CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HeaderMenu } from '../../components/header-menu/header-menu';
import { RestaurantService } from '../../services/restaurant-service';
import { Restaurant } from '../../models/restaurant-model';

@Component({
  standalone: true,
  selector: 'app-menu-page',
  templateUrl: './restaurant-menu-page.html',
  styleUrls: ['./restaurant-menu-page.scss'],
  imports: [NgIf, NgFor, CommonModule, HeaderMenu]
})
export class MenuPage {

  restaurant?: Restaurant;
  selectedDish: any = null;

  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private restaurantService: RestaurantService
  ) {}

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.restaurant = await this.restaurantService.getRestaurantById(id);
  }


  dishesMap: any = {
    food1: {
      name: 'Cheese Pizza',
      image: '/pizza1.jpeg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food2: {
      name: 'Mushroom Pizza',
      image: '/pizza2.jpeg',
      sizes: [
        { label: 'Medium', price: 2800 },
        { label: 'Large', price: 3500 }
      ]
    },
    food3: {
      name: 'Margarita Pizza',
      image: '/pizza3.jpeg',
      sizes: [
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food4: {
      name: 'Bacon & Pepparoni Pizza',
      image: '/pizza4.jpeg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food5: {
      name: 'Pizza Prosciutto',
      image: '/pizza5.jpeg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food6: {
      name: 'Chicken Pizza',
      image: '/pizza6.jpeg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food7: {
      name: 'Broccoli Veg Pizza',
      image: '/pizza7.jpeg',
      sizes: [
        { label: 'Small', price: 3000 },
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food8: {
      name: 'Veggie Pizza',
      image: '/pizza8.jpeg',
      sizes: [
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food9: {
      name: 'Creamy Tomato Pasta',
      image: '/pasta1.jpeg',
      sizes: [
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food10: {
      name: 'Parmesian Chicken Pasta',
      image: '/pasta2.jpeg',
      sizes: [
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food11: {
      name: 'Pasta de Rucula',
      image: '/pasta3.jpeg',
      sizes: [
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food12: {
      name: 'Vodka Pasta',
      image: '/pasta4.jpeg',
      sizes: [
        { label: 'Medium', price: 3500 },
        { label: 'Large', price: 4200 }
      ]
    },
    food13: {
      name: 'Half & Half Pizza',
      image: '/halfpizza.jpeg',
      sizes: [
        { label: 'Único', price: 3500 }
      ]
    },
    food14: {
      name: 'Half Pasta & Pizza',
      image: '/hlf&hlf.jpeg',
      sizes: [
        { label: 'Único', price: 3500 }
      ]
    },
    food15: {
      name: 'Half & Half Pasta',
      image: '/halfpasta.jpeg',
      sizes: [
        { label: 'Único', price: 3500 }
      ]
    },

    
    drink1: {
      name: 'Coca Cola',
      image: '/coke.jpeg',
      sizes: [
        { label: '500ml', price: 1200 },
        { label: '1.5L', price: 2000 }
      ]
    },
    drink2: {
      name: 'Cerveza',
      image: '/beer.jpeg',
      sizes: [
        { label: 'Pinta', price: 1800 }
      ]
    }
    
  };



  openDish(foodId: string) {
    this.selectedDish = this.dishesMap[foodId];
    this.quantity = 1;
  }

  increase() {
    this.quantity++;
  }
  
  decrease() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  closeDish() {
    this.selectedDish = null;
  }
}



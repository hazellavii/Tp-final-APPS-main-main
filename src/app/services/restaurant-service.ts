import { Injectable } from '@angular/core';
import { Restaurant } from '../models/restaurant-model';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  getAll(): Restaurant[] | PromiseLike<Restaurant[]> {
    throw new Error('Method not implemented.');
  }

  private apiUrl = 'https://restaurant-api.somee.com/api/Restaurant';

  constructor() {}

  // GET //
  async getRestaurants(): Promise<Restaurant[]> {
    const response = await fetch(this.apiUrl);

    if (!response.ok) {
      throw new Error('Error al obtener restaurantes');
    }

    return response.json();
  }

  // GET – RESTAURANTE POR ID
  
  async getRestaurantById(id: number): Promise<Restaurant> {
    const response = await fetch(`${this.apiUrl}/${id}`);

    if (!response.ok) {
      throw new Error('Error al obtener restaurante');
    }

    return response.json();
  }

  
  // POST  // 
  async createRestaurant(restaurant: Restaurant): Promise<Restaurant> {
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(restaurant)
    });

    if (!response.ok) {
      throw new Error('Error al crear restaurante');
    }

    return response.json();
  }


  // PUT //
  async updateRestaurant(id: number, restaurant: Restaurant): Promise<void> {
    const response = await fetch(`${this.apiUrl}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(restaurant)
    });

    if (!response.ok) {
      throw new Error('Error al actualizar restaurante');
    }
  }

  
  // DELETE //
  async deleteRestaurant(id: number): Promise<void> {
    const response = await fetch(`${this.apiUrl}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Error al eliminar restaurante');
    }
  }
}
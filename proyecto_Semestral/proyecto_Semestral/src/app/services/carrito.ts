import { Injectable } from '@angular/core';

interface Cafe {
  nombre: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carrito: Cafe[] = [];

  getCarrito() {
    return this.carrito;
  }

  agregarAlCarrito(cafe: Cafe) {
    this.carrito.push(cafe);
  }

  eliminarDelCarrito(index: number) {
    this.carrito.splice(index, 1);
  }

  limpiarCarrito() {
    this.carrito = [];
  }
}

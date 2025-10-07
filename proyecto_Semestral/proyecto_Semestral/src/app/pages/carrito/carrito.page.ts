import { Component, OnInit } from '@angular/core';
import { CarritoService } from 'src/app/services/carrito';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  standalone: false,
})
export class CarritoPage implements OnInit {
  carrito: any[] = [];

  constructor(private carritoService: CarritoService) {}

  ngOnInit() {
    this.carrito = this.carritoService.getCarrito();
  }

  eliminar(index: number) {
    this.carritoService.eliminarDelCarrito(index);
  }

  limpiar() {
    this.carritoService.limpiarCarrito();
    this.carrito = [];
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  usuarioActivo: string = 'Invitado';
  contadorCarrito: number = 0;
  carrito: any[] = [];

  cafes: any[] = [
    { 
      nombre: 'Café Espresso', 
      imagen: 'assets/cafe1.jpg', 
      descripcion: 'Un espresso fuerte y aromático con granos seleccionados.',
      ingredientes: ['Agua', 'Café molido'],
      abierto: false
    },
    { 
      nombre: 'Café Latte', 
      imagen: 'assets/cafe2.jpg', 
      descripcion: 'Café espresso con leche espumada para un sabor suave.',
      ingredientes: ['Espresso', 'Leche'],
      abierto: false
    },
    { 
      nombre: 'Capuccino', 
      imagen: 'assets/cafe3.jpg', 
      descripcion: 'Clásico capuccino con cacao espolvoreado encima.',
      ingredientes: ['Espresso', 'Leche', 'Cacao en polvo'],
      abierto: false
    },
    { 
      nombre: 'Mocaccino', 
      imagen: 'assets/cafe4.jpg', 
      descripcion: 'Combinación de espresso, leche y chocolate caliente.',
      ingredientes: ['Espresso', 'Leche', 'Chocolate'],
      abierto: false
    },
    { 
      nombre: 'Café Americano', 
      imagen: 'assets/cafe5.jpg', 
      descripcion: 'Espresso rebajado con agua caliente para un sabor ligero.',
      ingredientes: ['Espresso', 'Agua'],
      abierto: false
    }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    // Recuperar usuario logueado desde localStorage
    const usuario = localStorage.getItem('usuarioActivo');
    if (usuario) {
      this.usuarioActivo = usuario;
    }
  }

  toggleCard(cafe: any) {
    cafe.abierto = !cafe.abierto;
  }

  agregarAlCarrito(cafe: any) {
    this.carrito.push(cafe);
    this.contadorCarrito = this.carrito.length;
  }

  cerrarSesion() {
    // Borrar usuario logueado y volver al login
    localStorage.removeItem('usuarioActivo');
    this.router.navigate(['/inicio-sesion']);
  }
}

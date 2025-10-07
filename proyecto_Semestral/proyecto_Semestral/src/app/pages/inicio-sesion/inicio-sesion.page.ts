import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';

interface Usuario {
  usuario: string;
  correo: string;
  contrasena: string;
}

@Component({
  selector: 'app-inicio-sesion',
  templateUrl: './inicio-sesion.page.html',
  styleUrls: ['./inicio-sesion.page.scss'],
  standalone: false,
})
export class InicioSesionPage implements OnInit {
  usuario: string = '';
  correo: string = '';
  contrasena: string = '';

  // Usuarios válidos simulados
  usuariosValidos: Usuario[] = [
    { usuario: 'juan', correo: 'juan@gmail.com', contrasena: 'juan123' },
    { usuario: 'maria', correo: 'maria@gmail.com', contrasena: 'maria123' },
    { usuario: 'admin', correo: 'admin@gmail.com', contrasena: 'admin123' }
  ];

  constructor(
    private router: Router,
    private toastController: ToastController,
    private loadingController: LoadingController
  ) {}

  ngOnInit() {}

  async mostrarToast(mensaje: string, color: string = 'danger') {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: color
    });
    await toast.present();
  }

  async login() {
    if (!this.usuario) {
      this.mostrarToast('Falta completar el usuario.');
      return;
    }

    if (!this.correo) {
      this.mostrarToast('Falta completar el correo electrónico.');
      return;
    }

    if (!this.correo.endsWith('@gmail.com')) {
      this.mostrarToast('El correo debe terminar en @gmail.com.');
      return;
    }

    if (!this.contrasena) {
      this.mostrarToast('Falta completar la contraseña.');
      return;
    }

    if (this.contrasena.length < 6) {
      this.mostrarToast('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    // Verificar si coincide con un usuario válido
    const usuarioValido = this.usuariosValidos.find(
      u => u.usuario === this.usuario && u.correo === this.correo && u.contrasena === this.contrasena
    );

    if (!usuarioValido) {
      this.mostrarToast('Usuario o contraseña incorrectos.');
      return;
    }

    // Mostrar pantalla de carga
    const loading = await this.loadingController.create({
      message: 'Iniciando sesión...',
      spinner: 'crescent',
      duration: 2000,
      cssClass: 'custom-loading'
    });

    await loading.present();

    setTimeout(() => {
      loading.dismiss();
      localStorage.setItem('usuarioActivo', usuarioValido.usuario);

      this.mostrarToast(`Bienvenido, ${usuarioValido.usuario}`, 'success');
      this.router.navigate(['/home']);
    }, 2000);
  }
}

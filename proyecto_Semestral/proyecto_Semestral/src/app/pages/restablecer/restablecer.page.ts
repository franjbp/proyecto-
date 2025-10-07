import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-restablecer',
  templateUrl: './restablecer.page.html',
  styleUrls: ['./restablecer.page.scss'],
  standalone: false,
})
export class RestablecerPage implements OnInit {
  usuario: string = '';

  constructor(private toastController: ToastController) {}

  ngOnInit() {}

  async restablecer() {
    if (!this.usuario) {
      const toast = await this.toastController.create({
        message: 'Debes ingresar tu usuario',
        duration: 2000,
        position: 'bottom',
        color: 'danger'
      });
      await toast.present();
      return;
    }

    const toast = await this.toastController.create({
      message: `Se ha enviado un correo de recuperación al usuario: ${this.usuario}`,
      duration: 2500,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();
  }
}

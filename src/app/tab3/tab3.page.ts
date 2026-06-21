import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem, IonIcon, IonLabel, IonListHeader,
  IonInput, IonTextarea, IonButton, IonText, ToastController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, // Fundamental para los formularios reactivos
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem, IonIcon, IonLabel, IonListHeader,
    IonInput, IonTextarea, IonButton, IonText
  ],
})
export class Tab3Page {
  // Declaramos el formulario y las dependencias inyectadas
  public contactoForm: FormGroup;
  private formBuilder = inject(FormBuilder);
  private toastController = inject(ToastController);

  constructor() {
    // Inicializamos las reglas de validación
    this.contactoForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  // Método de interacción
  async enviarMensaje() {
    if (this.contactoForm.valid) {
      console.log('Ticket de contacto registrado:', this.contactoForm.value);
      
      const toast = await this.toastController.create({
        message: '¡Mensaje enviado con éxito a la bandeja de soporte!',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();

      this.contactoForm.reset();
    } else {
      // Activa los mensajes de error visuales si el formulario es inválido
      this.contactoForm.markAllAsTouched();
    }
  }
}
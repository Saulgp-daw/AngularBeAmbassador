import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-test',
  imports: [FormsModule, CommonModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss'
})
export class TestComponent {
  name: string = '';
  description: string = '';
  formSubmitted: boolean = false;

  onSubmit(form: any) {
    this.formSubmitted = true;
    if (form.valid) {
      console.log('Nombre:', this.name);
      console.log('Descripción:', this.description);
      alert(`Formulario enviado correctamente:\nNombre: ${this.name}\nDescripción: ${this.description}`);
      this.formSubmitted = false;
    }
  }

}

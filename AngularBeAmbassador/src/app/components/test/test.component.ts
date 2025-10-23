import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TestService } from '../../services/test.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [FormsModule, CommonModule, MatSnackBarModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss'
})

/**
 * Creamos las variables name, description y formSubmitted. Luego onSubmit validamos si los campos son válidos (no vacíos) 
 * y lanzamos una alerta si todo ha ido bien. Luego reseteamos formularios y variables. 
 */
export class TestComponent {
  name: string = '';
  description: string = '';
  formSubmitted: boolean = false;
  apiResponse: any;

  constructor(private testService: TestService) {}

  ComponentRequest(form: any) {
    this.formSubmitted = true;

    if (form.valid) {
      //Creamos un JSON con los valores del formulario
      const jsonData = {
        name: this.name,
        description: this.description
      };

      //Enviamos el objeto JSON al servicio
      this.testService.ServiceRequest(jsonData).subscribe({
        next: (result) => {
           console.log('Resultado:', result);
           this.apiResponse = result;

        }, error: (err) => {
          console.error('Error API:', err);
          alert('Ocurrió un error al enviar los datos.');
        }
      });

      console.log(`Formulario enviado correctamente:\nNombre: ${this.name}\nDescripción: ${this.description}`);
      this.formSubmitted = false;
      form.resetForm();  
    }
  }

}

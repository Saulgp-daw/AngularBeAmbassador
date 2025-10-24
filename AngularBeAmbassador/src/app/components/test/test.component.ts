import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TestService } from '../../services/test.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [FormsModule, CommonModule, MatSnackBarModule, TranslocoPipe],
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
  showDescription: boolean = false;
  apiResponse: any;

  constructor(private testService: TestService, private snackBar: MatSnackBar, private translocoService: TranslocoService) { }

  /**
   * Enviamos los datos que el usuario ha introducido en formato JSON para enviarlos a la API de BeAmbassador
   * @param form Formulario de angular con validaciones
   */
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
          // Enviamos la información al snackbar
          this.showSnackBar('snack-success', 'close');

        }, error: (err) => {
          console.error('Error API:', err);
          this.showSnackBar('snack-failure', 'close');
        }
      });

      this.formSubmitted = false;
      form.resetForm();
    }
  }

  // Método para mostrar el snackbar y sus ajustes
  /**
   * Llamamos al servicio de transloco para que reciba la clave que representaría en
   * el JSON y devuelva el idioma correspondiente
   * @param messageKey mensaje a mostrar
   * @param actionKey clave que debe encontrar en el JSON
   */
  private showSnackBar(messageKey: string, actionKey: string = 'close') {
    const message = this.translocoService.translate(messageKey);
    const action = this.translocoService.translate(actionKey);

    this.snackBar.open(message, action, {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  /**
   * Los botones de EN y ES llamarán a esta función que cambiará el idioma del JSON de transloco
   * @param lang Código de idioma ('es' | 'en')
   */
  switchLang(lang: string) {
    this.translocoService.setActiveLang(lang);
  }

}

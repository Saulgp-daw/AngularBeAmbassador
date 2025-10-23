import { Routes } from '@angular/router';
import { TestComponent } from './components/test/test.component';

/**
 * Importamos el componente Test que tendrá el formulario, enrutamos con el path vacío para que lo abra nada más arrancar
 */
export const routes: Routes = [
    { path: '', component: TestComponent }
];

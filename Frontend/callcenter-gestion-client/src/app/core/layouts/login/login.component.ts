import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import {StorageService} from "../../services/storage/storage.service";


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
   styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  mostrar2FA = false;

  otpDigits: string[] = Array(6).fill('');


 constructor(private authService: AuthService,
             private router: Router,
             private storageService: StorageService) {

 }

  onLogin(): void {

     const usuario = {
    username: this.username,
    password: this.password
  };

    this.error = '';
    this.authService.login(usuario).subscribe({
      next: () => {
        this.mostrar2FA = true; // ahora sí mostrar el campo para código
      },
      error: () => {
        this.error = 'Usuario o contraseña inválidos';
      }
    });
  }



  trackByIndex(index: number, item: any): number {
    return index;
  }





  verificar2FA(username: string, codigo: string): void {
    this.error = '';
    this.authService.verificarCodigo2FA(username, codigo).subscribe({
      next: (res) => {

        const app = res.aplicaciones.find((a: any) => a.codigo === 'CC'); // o usa la que te corresponda

        if (app && app.token) {
          localStorage.setItem('access_token', app.token);

          // Utilizar el StorageService para guardar usuario y app completo
          this.storageService.setCurrentUsr(res.usuario);
          this.storageService.setApp(app);



          // Redirigir al dashboard o página principal
          this.router.navigate(['/admin/procesos/gestion-audios']);
          //this.router.navigate(['/main/dashboard']);

        } else {
          this.error = 'No se pudo obtener la información de la aplicación';
        }

      },
      error: () => {
        this.error = 'Código 2FA incorrecto';
      }
    });
  }




  onInput(event: any, index: number) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    value = value.replace(/\D/g, '').charAt(0) || '';
    this.otpDigits[index] = value;

    if (value && index < this.otpDigits.length - 1) {
      const nextInput = input.nextElementSibling as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }

    if (index === this.otpDigits.length - 1 && value) {
      const codigo = this.otpDigits.join('');
      if (codigo.length === 6) {
        this.verificar2FA(this.username,codigo);
      }
    }
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace' && !input.value && index > 0) {
      const prevInput = input.previousElementSibling as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
      }
    }
  }


}

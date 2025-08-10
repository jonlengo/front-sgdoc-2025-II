import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginRequest } from '../../Model/Auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm!: FormGroup
  loginRequest!: LoginRequest
  showPassword = false;
  email: String = '';
  password: string = '';
  public submitted: boolean = false
  constructor(private fb: FormBuilder) {
    this.loginFormVerify()


  }
  loginFormVerify() {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")]],
      password: [null, [Validators.required, Validators.minLength(8)]]
    })
  }


  // Função para alternar entre tipo de senha visível e oculta
  togglePassword(): void {
    const passwordField = document.getElementById("password") as HTMLInputElement;
    this.showPassword = !this.showPassword;
  }

  // Função chamada ao submeter o formulário de login
  onSubmit(): void {
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return
    }
    this.submitted = true

    this.loginRequest = Object.assign({}, this.loginForm.value);
    console.log(this.loginRequest)

    // A lógica de autenticação pode ser implementada aqui, por exemplo, com um serviço de autenticação
  }

}

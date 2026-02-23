import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  loading = false;
  errorMsg = '';
  
  constructor(private fb:FormBuilder, private authService:AuthService, private router:Router) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['',[
        Validators.required,
        Validators.email
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6)
      ]] 
    });
  }

   get f() {
    return this.loginForm.controls;
  }

  onLogin(): void{

    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
       return;
    }

    this.loading = true;
    this.errorMsg = '';

    setTimeout(()=>{
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          console.log("Login success");
          this.loading = false;
          this.router.navigate(['productList','all']);
        },
        error: () => {
          this.loading = false;
          this.errorMsg = 'Invalid email and password';
        }
      });
    }, 1000);
  }

 
}

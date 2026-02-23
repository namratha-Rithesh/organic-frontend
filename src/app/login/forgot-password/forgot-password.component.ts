import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  form!: FormGroup;
  error = '';

  constructor(private fb:FormBuilder,private authService:AuthService, private router:Router) { }

  ngOnInit(): void {
    this.form= this.fb.group({
      email: ['',[Validators.required, Validators.email]]
    });
  }

  forgot() {
    if(this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.authService.forgotPassword(this.form.value.email)
      .subscribe(users =>{
        if(!users.length){
          this.error='Email not registered';
          return;
        }

        //Navigate to reset page
        this.router.navigate(['/auth/reset-password', users[0].id]);
      });
  }

}

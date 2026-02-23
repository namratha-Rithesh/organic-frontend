import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {

  signUpForm!: FormGroup;
  loading = false;
  errorMsg ='';

  constructor(private fb:FormBuilder, private router:Router, private authService: AuthService) { }

  ngOnInit(): void {
    this.signUpForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, {Validators: this.passwordMatch });
  }

  passwordMatch(form: FormGroup){
    const pass= form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return pass === confirm ? null: { mismatch:true };
  }

  submit(): void{
    if(this.signUpForm.invalid){
      this.signUpForm.markAllAsTouched();
      return;
    }

    const userData = {
      name: this.signUpForm.value.name,
      email: this.signUpForm.value.email,
      password: this.signUpForm.value.password
    };

    this.loading = true;
    this.errorMsg = '';
    console.log("new User: ", this.signUpForm.value);

    this.authService.checkUserExists(userData.email).subscribe({
      next: exists=>{
        if(exists){
          this.loading = false;
          this.errorMsg = 'Email already registered';
          return;
        }
        this.authService.register(userData).subscribe({
          next: () => {
            this.loading = false;
            alert('Account created successfully');
            this.router.navigate(['/auth/login']);
          },
          error: () => {
            this.loading = false;
            this.errorMsg = 'registration failed';
          }
        });
      },
      error: () => {
      this.loading = false;
      this.errorMsg = 'Something went wrong';
    }

    });

  }

}

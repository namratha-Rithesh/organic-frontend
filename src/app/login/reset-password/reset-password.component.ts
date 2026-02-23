import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  form!: FormGroup;
  userId! : string;

  constructor(private fb:FormBuilder, private authService:AuthService, private route:ActivatedRoute, private router:Router) { }

  ngOnInit(): void {
     this.form = this.fb.group({
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirm: ['', Validators.required]
  }, { validators: this.passwordMatch });

  this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.userId = id;
        console.log('User ID from route:', this.userId);
      }
    });
  }

  passwordMatch(control: AbstractControl): ValidationErrors | null {
    const pass = control.get('password')?.value;
    const confirm = control.get('confirm')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  submit(){
    console.log("Submit clicked", this.form.value);

    if(this.form.invalid) {
      console.log('FORM INVALID', this.form.errors);
      this.form.markAllAsTouched();
      return;
    }

    this.authService
      .resetPassword(this.userId, this.form.value.password)
      .subscribe({
        next: () => {
          alert('Password updated successfully');
          this.router.navigate(['/auth/login']);
        },
        error: err => {
          console.error(err);
          alert('Password reset failed');
        }
      });
  }


}

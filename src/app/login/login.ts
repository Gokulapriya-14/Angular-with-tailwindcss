// src/app/login/login.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../service/user.service';
import { ToastrService } from 'ngx-toastr';
import { noSpacesValidator } from '../validator/customvalidator';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  submitted = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email],],
    password: ['', [Validators.required, noSpacesValidator()]] 
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched()
      console.log('[Login] Form is invalid');
      return;
    }

    const email = this.f['email'].value;
    const password = this.f['password'].value;

    console.log('[Login] Submitting with:', { email, password });

    this.userService.login(email, password).subscribe({
      next: (user) => {
        if (user) {
           localStorage.setItem('user', JSON.stringify(user));  
          //console.log('[Login] Login successful:', user);
          this.toastr.success('Login successful!', 'Success');
          this.router.navigate(['/dashboard']);
        } else {
          console.warn('[Login] Invalid email or password');
          this.toastr.error('Invalid email or password', 'Login Failed');
        }
      },
      error: (err) => {
        console.error('[Login] Login error:', err);
        this.toastr.error('Something went wrong. Please try again later.', 'Error');
      }
    });
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }
}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../service/user.service';
import { ToastrService } from 'ngx-toastr';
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
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.userService.getUsers().subscribe(users => {
      const user = users.find(u =>
        u.email === this.f['email'].value && u.password === this.f['password'].value
      );

      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'logged-in');  
        this.toastr.success('Login successful!', 'Success');  
        this.router.navigate(['/dashboard']);
      } else {
        alert('Invalid credentials');
      }
    }, error => {
      console.error('Error fetching users:', error);
      alert('An error occurred. Please try again later.');
    });
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }
}

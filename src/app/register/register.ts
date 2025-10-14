import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../service/user.service'; // ✅ Add this
import { ToastrService } from 'ngx-toastr';
import { emailExistsValidator } from '../validator/emailexistsvalidation';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register implements OnInit {
  registerForm!: FormGroup;
  submitted = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private userService: UserService  ,// ✅ Inject it
        private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email],[emailExistsValidator(this.userService)] ],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['']
    }, {
      validators: this.passwordMatchValidator
    });
    this.registerForm.get('password')?.valueChanges.subscribe(passwordValue => {
    const confirmPasswordControl = this.registerForm.get('confirmPassword');

    if (passwordValue) {
      // Add required validator dynamically
      confirmPasswordControl?.setValidators([Validators.required]);
    } else {
      // Remove all validators dynamically
      confirmPasswordControl?.setValidators(null);
    }
    confirmPasswordControl?.updateValueAndValidity();
  });

  }

  passwordMatchValidator(form: AbstractControl) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      form.get('confirmPassword')?.setErrors({ mismatch: true });
    } else {
      form.get('confirmPassword')?.setErrors(null);
    }
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.registerForm.invalid) return;

    const user: User = {
      name: this.f['name'].value,
      email: this.f['email'].value,
      password: this.f['password'].value
    };

    // ✅ Save user to backend
    this.userService.createUser(user).subscribe({
      next: () => {
        this.toastr.success('Registration successful!')
        //alert('Registration successful!');
        this.router.navigate(['/login']);  
      },
      error: (err) => {
        console.error('Registration error:', err);
        alert('Registration failed. Please try again.');
      }
    });
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}

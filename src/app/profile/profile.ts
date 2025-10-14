import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CanComponentDeactivate } from '../can-deactivate-guard';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Edit Profile</h2>
<p>Name: {{ form.get('name')?.value }}</p> <!-- Display the form value -->
<form [formGroup]="form">
  <input type="text" formControlName="name" placeholder="Name" />
</form>
  `
})
export class Profile implements CanComponentDeactivate {
  form: FormGroup;

  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.form = this.fb.group({
      name: ['']
    });
  }
ngOnInit() {
    
    const userData = this.route.snapshot.data['user'];
    if (userData) {
      this.form.patchValue({
        name: userData.name || ''
      });
    }
  }


  canDeactivate(): boolean {
    if (this.form.dirty) {
      return confirm('You have unsaved changes. Are you sure you want to leave this page?');
    }
    return true;
  }
}

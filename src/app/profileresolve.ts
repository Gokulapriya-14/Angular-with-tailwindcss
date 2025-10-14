import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { UserService } from './service/user.service';

@Injectable({ providedIn: 'root' })
export class ProfileResolver implements Resolve<any> {
  constructor(private userService: UserService) {}

  resolve(): Observable<any> {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return this.userService.getUserById(user.id);
}

}

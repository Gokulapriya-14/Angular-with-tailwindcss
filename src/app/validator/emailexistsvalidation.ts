import { AbstractControl } from '@angular/forms';
import { UserService } from '../service/user.service';
import { debounceTime, switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export function emailExistsValidator(userService: UserService) {
  return (control: AbstractControl) => {
    if (!control.value) {
      return of(null); // Skip validation if empty
    }

    return of(control.value).pipe(
      debounceTime(300), // avoid spamming the API
      switchMap(email =>
        userService.checkEmailExists(email).pipe(
          map(exists => (exists ? { emailTaken: true } : null)),
          catchError(() => of(null)) // Fail silently
        )
      )
    );
  };
}

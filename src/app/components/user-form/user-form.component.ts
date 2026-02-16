import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { UserForm } from './user-form';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
})
export class UserFormComponent {
  user: User = { id: 0, nome: '', email: '' };

  constructor(private userService: UserService) {}

  saveUser() {
    if (this.user.id === 0) {
      this.userService.addUser({ ...this.user });
    } else {
      this.userService.updateUser({ ...this.user });
    }
    this.user = { id: 0, nome: '', email: '' };
  }
}

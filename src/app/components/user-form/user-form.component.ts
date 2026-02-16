import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.scss',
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

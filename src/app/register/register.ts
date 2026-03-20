import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html'
})
export class RegisterComponent {

  user:any = {};

  constructor(private userService:UserService){}

  registerUser(){
    this.userService.register(this.user);
    alert("User Registered");
  }

}
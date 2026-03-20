import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {

  email:string="";
  password:string="";

  constructor(private userService:UserService){}

  loginUser(){

    if(this.userService.login(this.email,this.password)){
      alert("Login Successful");
    }
    else{
      alert("Invalid Login");
    }

  }

}
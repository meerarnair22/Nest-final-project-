import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  user = {
    name: '',
    email: '',
    password: ''
  };

  constructor(private router: Router) {}

  register() {
   
    localStorage.setItem('user', JSON.stringify(this.user));

    alert('Registration successful!');


    this.router.navigate(['/login']);
  }
}
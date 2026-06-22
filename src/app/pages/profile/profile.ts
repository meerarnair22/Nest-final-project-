import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgForOf } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, NgIf, NgForOf],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  isEditing = false;
  newSkill = '';

  user: any = {
    name: 'Meera',
    role: 'Frontend Developer',
    email: 'meera@email.com',
    location: 'Kerala',
    avatar: '',
    skills: ['Angular', 'HTML', 'CSS']
  };

  stats = {
    totalTasks: 10,
    completed: 6,
    productivity: 60
  };

  ngOnInit() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;

    if (!this.isEditing) {
     
      localStorage.setItem('user', JSON.stringify(this.user));
    }
  }

  addSkill() {
    if (this.newSkill.trim()) {
      this.user.skills.push(this.newSkill);
      this.newSkill = '';
    }
  }
}
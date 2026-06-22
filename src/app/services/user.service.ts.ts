import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() {}

  // ===== USER =====
  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  updateUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // ===== TASKS =====
  getTasks() {
    return JSON.parse(localStorage.getItem('tasks') || '[]');
  }

  saveTasks(tasks: any[]) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

}
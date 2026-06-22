import { Component } from '@angular/core';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  imports: [NgForOf]
})
export class DashboardComponent {

  user = { name: 'Meera' };

  tasks = [
    { title: 'Complete Angular project', completed: true },
    { title: 'Prepare presentation', completed: false },
    { title: 'Study unit testing', completed: false },
    { title: 'Fix dashboard UI', completed: true }
  ];

  get totalTasks() {
    return this.tasks.length;
  }

  get completedTasks() {
    return this.tasks.filter(t => t.completed).length;
  }

  get pendingTasks() {
    return this.tasks.filter(t => !t.completed).length;
  }

  toggleTask(task: any) {
    task.completed = !task.completed;
  }
}
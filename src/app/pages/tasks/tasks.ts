import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, NgForOf } from '@angular/common';
import { TaskService, Task } from '../../services/task';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [FormsModule, NgForOf],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],

 
})
export class TasksComponent implements OnInit {

  newTask = '';
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data.slice(0, 10);
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }
  

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.unshift({
        userId: 1,
        id: Date.now(),
        title: this.newTask,
        completed: false
      });
      this.newTask = '';
    }
  }

  markComplete(index: number) {
    this.tasks[index].completed = true;
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
  
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.css']
})
export class SettingsComponent {
changePassword() {
throw new Error('Method not implemented.');
}

  darkMode = true;
  notifications = true;
toggleTheme() {
  document.body.classList.toggle('light-mode');
}
}
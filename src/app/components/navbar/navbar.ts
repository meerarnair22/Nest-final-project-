import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  isCollapsed = false;

toggleSidebar() {
  this.isCollapsed = !this.isCollapsed;
}

}
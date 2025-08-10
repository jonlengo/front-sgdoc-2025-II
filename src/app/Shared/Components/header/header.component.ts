import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router} from '@angular/router';
import { MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, MatToolbarModule, MatIconModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() drawer?: MatSidenav;
  constructor(private router: Router) { }
  onclick() {
    this.router.navigate([''])

  }


}

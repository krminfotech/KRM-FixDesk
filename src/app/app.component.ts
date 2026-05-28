import { Component, OnInit } from '@angular/core';
import { AuthService } from './shared/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'KRM FixDesk';

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.auth.setTheme(this.auth.getStoredTheme());
  }
}

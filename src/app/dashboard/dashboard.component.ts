import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HtmlDemoComponent } from '../html-demo/html-demo.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, HtmlDemoComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-html-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './html-demo.component.html'
})
export class HtmlDemoComponent {
  userInput = '';
  unsafeHtml = '';
  safeHtml!: SafeHtml;

  constructor(private sanitizer: DomSanitizer) {}

  renderUnsafe() {
    this.unsafeHtml = this.userInput;
  }

  renderSafe() {
    this.safeHtml = this.sanitizer.sanitize(1, this.userInput) || '';
  }
}

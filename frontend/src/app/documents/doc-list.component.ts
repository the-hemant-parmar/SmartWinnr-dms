import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-doc-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page">
      <div class="header">
        <h2>Your Documents</h2>
        <a routerLink="/docs/upload">Upload</a>
      </div>

      <ul class="doc-list">
        <li *ngFor="let d of docs">{{ d.title }}</li>
      </ul>
    </div>
  `,
})
export class DocListComponent {
  docs: any[] = [];
  constructor(private http: HttpClient) {
    this.http
      .get<any[]>('http://localhost:4000/api/docs', {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      })
      .subscribe((d) => (this.docs = d));
  }
}

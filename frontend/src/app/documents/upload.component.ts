import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h3>Upload Document</h3>
    <input type="file" (change)="onFile($event)" />
    <input [(ngModel)]="title" placeholder="title" />
    <button (click)="upload()">Upload</button>
  `,
})
export class UploadComponent {
  file!: File;
  title = '';

  constructor(private http: HttpClient) {}

  onFile(e: any) {
    this.file = e.target.files[0];
  }

  upload() {
    const fd = new FormData();
    fd.append('file', this.file);
    fd.append('title', this.title);

    this.http
      .post('http://localhost:4000/api/docs/upload', fd, {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
      })
      .subscribe();
  }
}

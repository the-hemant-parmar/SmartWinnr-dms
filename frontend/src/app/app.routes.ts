import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { DocListComponent } from './documents/doc-list.component';
import { UploadComponent } from './documents/upload.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'docs',
    canActivate: [authGuard],
    children: [
      { path: '', component: DocListComponent },
      { path: 'upload', component: UploadComponent },
    ],
  },
  { path: '**', redirectTo: 'login' },
];

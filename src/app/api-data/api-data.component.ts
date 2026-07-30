import { Component, OnInit } from '@angular/core';
import { ApiService, Post } from '../services/api.service';

@Component({
  selector: 'app-api-data',
  templateUrl: './api-data.component.html',
  standalone: false,
  styleUrls: ['./api-data.component.css']
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = true;
  error = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getPosts().subscribe({
      next: (data) => {
        this.posts = data.slice(0, 6);
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load data right now. Please try again later.';
        this.loading = false;
      }
    });
  }
}

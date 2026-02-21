import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

// TODO - separate into its own class
export interface Repo
{
  id: number;
  name: string;
  full_name: string;
  description: string;
  stargazers_count: number;
  open_issues_count: number;
  html_url: string;
  updated_at: string;
}

export interface PullRequest {
  id: number;
  number: number;
  title: string;
  state: string;
  user: { login: string; avatar_url: string };
  created_at: string;
  html_url: string;
}


@Injectable({ providedIn: 'root'})
export class GithubService {

  private http = inject(HttpClient);
  private baseUrl = 'https://api.github.com';

  getRepos(username: string): Observable<Repo[]> {
    return this.http.get<Repo[]>(`${this.baseUrl}/users/${username}/repos?sort=updated&per_page=20`);
  }

  getPullRequests(owner: string, repo: string): Observable<PullRequest[]>{
    return this.http.get<PullRequest[]>(
      `${this.baseUrl}/repos/${owner}/${repo}/pulls?state=all&per_page=20`
    );
  }

  constructor() { }
}

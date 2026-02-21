import { Component, input, inject, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService, PullRequest, Repo } from '../../services/github.service';

@Component({
  selector: 'app-pull-request-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pull-request-list.component.html',
  styleUrl: './pull-request-list.component.css'
})
export class PullRequestListComponent {
  repo = input<Repo | null>(null);

  private github = inject(GithubService);

  pullRequests = signal<PullRequest[]>([]);
  loading = signal(false);
  error = signal('');

  constructor() {
    effect(() => {
      const selectedRepo = this.repo();
      if (selectedRepo) {
        this.fetchPullRequests(selectedRepo);
      }
    });
  }

  fetchPullRequests(repo: Repo) {
    this.loading.set(true);
    this.error.set('');
    const [owner] = repo.full_name.split('/');
    this.github.getPullRequests(owner, repo.name).subscribe({
      next: (data) => {
        this.pullRequests.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load pull requests.');
        this.loading.set(false);
      }
    });
  }
}
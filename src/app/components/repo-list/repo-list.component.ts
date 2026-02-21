import { Component, input, output, inject, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService, Repo } from '../../services/github.service';

@Component({
  selector: 'app-repo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './repo-list.component.html',
  styleUrl: './repo-list.component.css'
})
export class RepoListComponent {
  username = input<string>('');
  repoSelected = output<Repo>();

  private github = inject(GithubService);
  
  repos = signal<Repo[]>([]);
  loading = signal(false);
  error = signal('');

  constructor() {
    effect(() => {
      const user = this.username();
      if(user)
      {
        this.fetchRepos(user);
      }
    });
  }

fetchRepos(username: string)
{
  this.loading.set(true);
  this.error.set('');
  this.github.getRepos(username).subscribe({
    next: (data) => {
      this.repos.set(data);
      this.loading.set(false);
    },
    error: (err) => {
      this.error.set('User not found or API error');
      this.loading.set(false);
    }
  });
}

selectRepo(repo: Repo)
{
  this.repoSelected.emit(repo);
}

}

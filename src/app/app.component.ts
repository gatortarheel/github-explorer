import { Component, signal } from '@angular/core';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { RepoListComponent } from './components/repo-list/repo-list.component';
import { PullRequestListComponent } from './components/pull-request-list/pull-request-list.component';
import { Repo } from './services/github.service';


@Component({
  selector: 'app-root',
  imports: [SearchBarComponent, RepoListComponent, PullRequestListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  currentUsername = signal('');
  selectedRepo = signal<Repo | null>(null);

  onSearch(username: string){
    this.currentUsername.set(username);
    this.selectedRepo.set(null);
  }

  onRepoSelected(repo: Repo){
    this.selectedRepo.set(repo);
  }
}

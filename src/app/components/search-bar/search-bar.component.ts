import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  username = signal('');
  userSearch = output<string>();

  onSearch() {
    const value = this.username().trim();
    if(value)
    {
      this.userSearch.emit(value);
    }
  }
}

import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchTerm = signal('');
  isChefRoute = signal(false);

  constructor(private router: Router) {
    this.updateNavbarSearchState();

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.updateNavbarSearchState());
  }

  protected readonly title = signal('frontend_weblap');

  onSearchInput(value: string) {
    this.searchTerm.set(value);

    if (!this.isChefRoute()) {
      return;
    }

    this.router.navigate([], {
      queryParams: { search: value || null },
      queryParamsHandling: 'merge',
    });
  }

  private updateNavbarSearchState() {
    const currentUrl = this.router.url;
    const [path, query = ''] = currentUrl.split('?');
    const isChefPage = path === '/chef';
    const params = new URLSearchParams(query);

    this.isChefRoute.set(isChefPage);
    this.searchTerm.set(isChefPage ? params.get('search') ?? '' : '');
  }
}

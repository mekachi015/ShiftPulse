import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/authentication-service/auth-service';

@Component({
  selector: 'app-side-rail',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-rail.html',
  styleUrl: './side-rail.css',
})
export class SideRail {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/auth');
  }
}

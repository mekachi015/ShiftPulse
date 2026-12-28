import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-side-rail',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-rail.html',
  styleUrl: './side-rail.css',
})
export class SideRail {}

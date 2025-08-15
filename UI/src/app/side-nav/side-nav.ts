import { Component } from '@angular/core';
import { MaterialModule } from '../material/material-module';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'side-nav',
  imports: [MaterialModule, RouterModule],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.scss'
})
export class SideNav {
  navItems: {name: string; link: string}[] = [
    {name: 'maintenance', link: 'maintenance'},
    {name: 'view data', link: 'view'}
  ];
}

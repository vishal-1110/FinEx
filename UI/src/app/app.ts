import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterOutlet } from '@angular/router';
import { MaterialModule } from './material/material-module';
import { PageHeader } from './page-header/page-header';
import { SideNav } from './side-nav/side-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MaterialModule, PageHeader, SideNav],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'UI';

  menuClicked: boolean = false
}

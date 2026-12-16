import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'shared-sidebar',
  templateUrl: './sidebar.component.html',
  styles: `.list-group-item:hover{cursor:pointer;}`
})
export class SidebarComponent {

}

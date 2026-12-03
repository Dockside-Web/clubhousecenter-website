import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { contactInfo } from '../../data/info';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();
  contact = contactInfo;
}

import { Component, computed, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { spaces, SpaceUse } from '../../data/spaces';

// /spaces - every available space as a wide row card, with optional type filter
@Component({
  selector: 'app-spaces',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './spaces.html',
  styleUrls: ['./spaces.css']
})
export class SpacesPage {
  spaces = spaces;
  filter = signal<SpaceUse | 'All'>('All');

  // One filter button per space type that is actually listed (hidden when there's only one type)
  filters = computed(() => {
    const uses = [...new Set(spaces.map(s => s.use))];
    return [
      { label: 'All', value: 'All' as const, count: spaces.length },
      ...uses.map(use => ({ label: use, value: use, count: spaces.filter(s => s.use === use).length })),
    ];
  });

  visible = computed(() => {
    const f = this.filter();
    return f === 'All' ? spaces : spaces.filter(s => s.use === f);
  });
}

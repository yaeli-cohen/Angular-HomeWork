import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-finish',
  templateUrl: './finish.html',
  styleUrl: './finish.css',
})
export class Finish {
  private route = inject(ActivatedRoute);
  name = this.route.snapshot.queryParamMap.get('name') ?? '';
}
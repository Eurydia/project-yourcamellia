import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-camellia-flower',
  standalone: true,
  templateUrl: './camellia-flower.component.html',
  styleUrl: './camellia-flower.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-open]': 'isOpen',
    '[class.is-animating]': 'isAnimating',
    '[class.press-phase-a]': 'pressPhase === "a"',
    '[class.press-phase-b]': 'pressPhase === "b"',
  },
})
export class CamelliaFlowerComponent {
  @Input() isOpen = false;
  @Input() isAnimating = false;
  @Input() pressPhase: 'a' | 'b' = 'a';
}

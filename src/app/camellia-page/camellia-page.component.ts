import {
  ChangeDetectionStrategy,
  Component,
  computed,
  type OnDestroy,
  signal,
} from "@angular/core";
import { CamelliaFlowerComponent } from "../camellia-flower/camellia-flower.component";
import { CamelliaLetterComponent } from "../camellia-letter/camellia-letter.component";
import { GardenBackgroundComponent } from "../garden-background/garden-background.component";

@Component({
  selector: "app-camellia-page",
  standalone: true,
  imports: [
    CamelliaFlowerComponent,
    GardenBackgroundComponent,
    CamelliaLetterComponent,
  ],
  templateUrl: "./camellia-page.component.html",
  styleUrl: "./camellia-page.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CamelliaPageComponent implements OnDestroy {
  private readonly totalPresses = 5;
  private animationTimer: ReturnType<typeof setTimeout> | undefined;
  readonly presses = signal(0);
  readonly letterOpen = signal(false);
  readonly isAnimating = signal(false);
  readonly pressPhase = signal<"a" | "b">("a");
  readonly remainingPresses = computed(
    () => this.totalPresses - this.presses(),
  );

  pressCamellia(): void {
    if (this.letterOpen()) {
      return;
    }

    this.pressPhase.update((phase) => (phase === "a" ? "b" : "a"));
    this.isAnimating.set(true);
    if (this.animationTimer) {
      clearTimeout(this.animationTimer);
    }
    this.animationTimer = setTimeout(() => this.isAnimating.set(false), 280);

    const nextPresses = Math.min(this.totalPresses, this.presses() + 1);
    this.presses.set(nextPresses);

    if (nextPresses === this.totalPresses) {
      this.letterOpen.set(true);
    }
  }

  closeLetter(): void {
    this.letterOpen.set(false);
    this.presses.set(0);
  }

  ngOnDestroy(): void {
    if (this.animationTimer) {
      clearTimeout(this.animationTimer);
    }
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  type OnDestroy,
  signal,
  viewChild,
} from "@angular/core";
import { CamelliaFlowerComponent } from "../camellia-flower/camellia-flower.component";
import { CamelliaLetterComponent } from "../camellia-letter/camellia-letter.component";
import { GardenBackgroundComponent } from "../garden-background/garden-background.component";
import {
  CamelliaConfettiService,
  type ConfettiBurst,
} from "./camellia-confetti.service";
import { CamelliaSoundService } from "./camellia-sound.service";

@Component({
  selector: "app-camellia-page",
  standalone: true,
  imports: [
    CamelliaFlowerComponent,
    GardenBackgroundComponent,
    CamelliaLetterComponent,
  ],
  providers: [CamelliaConfettiService, CamelliaSoundService],
  templateUrl: "./camellia-page.component.html",
  styleUrl: "./camellia-page.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CamelliaPageComponent implements OnDestroy {
  private readonly totalPresses = 5;
  private nextBurstId = 0;
  private readonly burstTimers = new Set<ReturnType<typeof setTimeout>>();
  private readonly flowerButton =
    viewChild<ElementRef<HTMLButtonElement>>("flowerButton");
  private readonly scene = viewChild<ElementRef<HTMLElement>>("scene");
  private animationTimer: ReturnType<typeof setTimeout> | undefined;
  readonly presses = signal(0);
  readonly letterOpen = signal(false);
  readonly isAnimating = signal(false);
  readonly pressPhase = signal<"a" | "b">("a");
  readonly confettiBursts = signal<ConfettiBurst[]>([]);

  constructor(
    readonly sound: CamelliaSoundService,
    private readonly confetti: CamelliaConfettiService,
  ) {}

  pressCamellia(): void {
    if (this.letterOpen()) {
      return;
    }

    this.sound.playHooray();
    this.dropConfetti();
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
    this.flowerButton()?.nativeElement.focus();
  }

  ngOnDestroy(): void {
    if (this.animationTimer) {
      clearTimeout(this.animationTimer);
    }
    for (const timer of this.burstTimers) {
      clearTimeout(timer);
    }
  }

  private dropConfetti(): void {
    const scene = this.scene()?.nativeElement;
    if (!scene) {
      return;
    }

    const burst: ConfettiBurst = {
      id: this.nextBurstId++,
      pieces: this.confetti.createPieces(),
    };
    this.confettiBursts.update((bursts) => [...bursts, burst]);
    const timer = setTimeout(() => {
      this.confettiBursts.update((bursts) =>
        bursts.filter((item) => item.id !== burst.id),
      );
      this.burstTimers.delete(timer);
    }, 4900);
    this.burstTimers.add(timer);
  }
}

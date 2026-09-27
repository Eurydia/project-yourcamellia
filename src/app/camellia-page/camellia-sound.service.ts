import { isPlatformBrowser } from "@angular/common";
import {
  Injectable,
  inject,
  type OnDestroy,
  PLATFORM_ID,
  signal,
} from "@angular/core";

@Injectable()
export class CamelliaSoundService implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly activeSounds = new Set<HTMLAudioElement>();
  private cheer: HTMLAudioElement | undefined;
  readonly muted = signal(false);

  toggleMuted(): void {
    this.muted.update((muted) => !muted);
    if (this.muted()) {
      for (const sound of this.activeSounds) {
        sound.pause();
      }
      this.activeSounds.clear();
    }
  }

  playHooray(): void {
    if (this.muted() || !this.isBrowser) {
      return;
    }

    this.cheer ??= Object.assign(new Audio("audio/group-yay-cheer.mp3"), {
      preload: "auto",
    });
    const sound = this.cheer.cloneNode() as HTMLAudioElement;
    sound.volume = 0.9;
    this.activeSounds.add(sound);
    const release = () => this.activeSounds.delete(sound);
    sound.addEventListener("ended", release, { once: true });
    sound.addEventListener("error", release, { once: true });
    void sound.play().catch(release);
  }

  ngOnDestroy(): void {
    for (const sound of this.activeSounds) {
      sound.pause();
    }
    this.activeSounds.clear();
  }
}

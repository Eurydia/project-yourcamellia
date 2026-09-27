import {
  type AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  HostListener,
  output,
  viewChild,
} from "@angular/core";

@Component({
  selector: "app-camellia-letter",
  standalone: true,
  templateUrl: "./camellia-letter.component.html",
  styleUrl: "./camellia-letter.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CamelliaLetterComponent implements AfterViewInit {
  readonly closed = output<void>();
  private readonly letterDialog =
    viewChild.required<ElementRef<HTMLElement>>("letterDialog");

  ngAfterViewInit(): void {
    this.letterDialog().nativeElement.focus();
  }

  @HostListener("document:keydown", ["$event"])
  handleKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape") {
      event.preventDefault();
      this.closed.emit();
    } else if (event.key === "Tab") {
      event.preventDefault();
      this.letterDialog().nativeElement.focus();
    }
  }

  dismissOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}

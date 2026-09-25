import { ChangeDetectionStrategy, Component, output } from "@angular/core";

@Component({
  selector: "app-camellia-letter",
  standalone: true,
  templateUrl: "./camellia-letter.component.html",
  styleUrl: "./camellia-letter.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CamelliaLetterComponent {
  readonly closed = output<void>();
}

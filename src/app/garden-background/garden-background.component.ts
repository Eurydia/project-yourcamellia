import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "app-garden-background",
  standalone: true,
  templateUrl: "./garden-background.component.html",
  styleUrl: "./garden-background.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GardenBackgroundComponent {}

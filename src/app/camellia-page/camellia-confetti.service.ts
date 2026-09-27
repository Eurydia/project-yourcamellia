import { Injectable } from "@angular/core";

export interface ConfettiPiece {
  id: number;
  color: string;
  delay: number;
  drift: number;
  duration: number;
  rotation: number;
  shape: "square" | "petal" | "ribbon";
  size: number;
  x: number;
}

export interface ConfettiBurst {
  id: number;
  pieces: ConfettiPiece[];
}

@Injectable()
export class CamelliaConfettiService {
  private readonly colors = [
    "#bd7779",
    "#d69a94",
    "#f0d8c8",
    "#faf0df",
    "#a7a887",
    "#c8ad71",
  ];

  createPieces(): ConfettiPiece[] {
    const count = 76;
    return Array.from({ length: count }, (_, id) => ({
      id,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      delay: Math.random() * 360,
      drift: Math.round((Math.random() - 0.5) * 420),
      duration: Math.round(2500 + Math.random() * 2100),
      rotation: Math.round((Math.random() - 0.5) * 1080),
      shape: (["square", "petal", "ribbon"] as const)[
        Math.floor(Math.random() * 3)
      ],
      size: Math.round(5 + Math.random() * 7),
      x: Math.random() * 106 - 3,
    }));
  }
}

export type Fruit = 'bloodOrange' | 'yuzu' | 'kiwi' | 'strawberry' | 'fig' | 'watermelon';
export type ToggleFruit = Exclude<Fruit, 'strawberry' | 'fig'>;
export interface PulpKitElement extends HTMLElement {
  readonly score: number;
  clear(): void;
}
export interface PulpKitToggle extends PulpKitElement {
  checked: boolean;
  fruit: ToggleFruit;
  value: string;
  toggle(): void;
}
export interface PulpKitStepper extends PulpKitElement {
  value: number;
  refill(): void;
}
export interface PulpKitButton extends PulpKitElement {
  confirmed: boolean;
  burst(): void;
  reset(): void;
}
export interface PulpKitMatrix extends PulpKitElement {
  selected: Fruit[];
  value: string;
  toggleFruit(key: Fruit): void;
  reset(): void;
}
export interface ToggleChangeDetail { checked: boolean; fruit: ToggleFruit; score: number; }
export interface StepperChangeDetail { value: number; score: number; }
export interface MatrixChangeDetail { selected: Fruit[]; value: string; count: number; score: number; }
export interface ConfirmDetail { confirmed: true; score: number; }
export interface ResetDetail { confirmed: false; }

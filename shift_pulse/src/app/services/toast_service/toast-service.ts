import { Injectable , signal} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly _message = signal<string | null>(null);
  readonly message = this._message.asReadonly();
  private timer?: ReturnType<typeof setTimeout>;

  show(message: string, durationMs = 2800): void {
    this._message.set(message);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this._message.set(null), durationMs);
  }
}

import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterOutlet } from '@angular/router';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedModule, RouterOutlet],
      declarations: [AppComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('creates the country search shell', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows all three search modes and a routing outlet', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const shell = fixture.nativeElement as HTMLElement;
    const searchModes = Array.from(shell.querySelectorAll('shared-sidebar li'))
      .map((item) => item.textContent?.trim());
    expect(searchModes).toEqual(['Por Capital', 'Por Pais', 'Por Region']);
    expect(shell.querySelector('router-outlet')).not.toBeNull();
  });
});

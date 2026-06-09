import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { AuthService } from '../../services/auth.service';
import { WelcomeComponent } from './welcome';

describe('WelcomeComponent', () => {
  let component: WelcomeComponent;
  let fixture: ComponentFixture<WelcomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WelcomeComponent],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: () => of({
              access: 'demo-access-token',
              refresh: 'demo-refresh-token',
              user: {
                id: 1,
                email: 'demo@fintrack.pro',
                full_name: 'Demo User',
                currency: 'USD'
              }
            })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WelcomeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens the dashboard after the demo login succeeds', () => {
    let destination = '';
    component.onNavigate.subscribe((screen) => destination = screen);

    component.viewDemo();

    expect(destination).toBe('dashboard');
    expect(component.isDemoLoading).toBe(false);
    expect(component.demoError).toBe('');
  });
});

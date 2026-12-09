import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrivacidadeComponent } from './privacidade.component';

describe('PrivacidadeComponent', () => {
  let component: PrivacidadeComponent;
  let fixture: ComponentFixture<PrivacidadeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivacidadeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PrivacidadeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

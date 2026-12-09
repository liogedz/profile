import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CertView } from './cert-view';

describe('CertView', () => {
  let component: CertView;
  let fixture: ComponentFixture<CertView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CertView],
    }).compileComponents();

    fixture = TestBed.createComponent(CertView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

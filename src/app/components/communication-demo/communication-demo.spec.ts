import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommunicationDemo } from './communication-demo';

describe('CommunicationDemo', () => {
  let component: CommunicationDemo;
  let fixture: ComponentFixture<CommunicationDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunicationDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(CommunicationDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

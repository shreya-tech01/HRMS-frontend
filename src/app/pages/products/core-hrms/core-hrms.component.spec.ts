import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoreHrmsComponent } from './core-hrms.component';

describe('CoreHrmsComponent', () => {
  let component: CoreHrmsComponent;
  let fixture: ComponentFixture<CoreHrmsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoreHrmsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CoreHrmsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

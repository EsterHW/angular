import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArnonaComponent } from './arnona.component';

describe('ArnonaComponent', () => {
  let component: ArnonaComponent;
  let fixture: ComponentFixture<ArnonaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArnonaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ArnonaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

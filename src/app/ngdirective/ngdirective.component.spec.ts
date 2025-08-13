import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgdirectiveComponent } from './ngdirective.component';

describe('NgdirectiveComponent', () => {
  let component: NgdirectiveComponent;
  let fixture: ComponentFixture<NgdirectiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgdirectiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgdirectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProductsForm } from './admin-products-form';

describe('AdminProductsForm', () => {
  let component: AdminProductsForm;
  let fixture: ComponentFixture<AdminProductsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProductsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminProductsForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

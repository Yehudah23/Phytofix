import { TestBed } from '@angular/core/testing';
import { ApiService } from './api.service';
import { ProductService } from './product.service';

describe('ProductService', () => {
  it('shows the current catalogue while the API request is still pending', () => {
    const api = { request: () => new Promise<never>(() => {}) };
    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: api }],
    });

    const service = TestBed.inject(ProductService);
    const phytoGold = service.products().find((product) => product.id === 'phyto-gold-tea');

    expect(phytoGold?.name).toBe('PhytoGold Tea');
    expect(phytoGold?.price).toBe(10000);
  });

  it('replaces legacy product details while preserving API IDs', async () => {
    const api = {
      request: async () => [
        { id: '1', name: 'FIX-IT HERBAL CAPSULE', type: 'Old type', price: 25000, image: '/fix-it.PNG', alt: 'Old alt', description: 'Old description' },
        { id: '2', name: 'GLUCOFIX HERBAL CAPSULE', type: 'Old type', price: 25000, image: '/product%202.PNG', alt: 'Old alt', description: 'Old description' },
        { id: '3', name: 'PHYTOGOLDTEA', type: 'Old type', price: 10000, image: '/product%203.PNG', alt: 'Old alt', description: 'Old description' },
      ],
    };
    TestBed.configureTestingModule({
      providers: [{ provide: ApiService, useValue: api }],
    });

    const service = TestBed.inject(ProductService);
    await service.load();

    expect(service.products().map(({ id, name, price, image }) => ({ id, name, price, image }))).toEqual([
      { id: '1', name: 'Arkoril Herbal Capsule', price: 25000, image: '/Akoril Herbal Capsule.jpeg' },
      { id: '2', name: 'Morvia Herbal Capsule', price: 25000, image: '/Morvia Herbal Capsule.jpeg' },
      { id: '3', name: 'PhytoGold Tea', price: 10000, image: '/Phyto Gold tea.jpeg' },
    ]);
  });
});

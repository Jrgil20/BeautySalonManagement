import { describe, it, expect } from 'vitest';
import { mockDataProvider } from '../mockDataProvider';

describe('mockDataProvider', () => {
  describe('salons', () => {
    it('returns active mock salons and supports name search', async () => {
      const salons = await mockDataProvider.salons.getActive();
      expect(salons.length).toBeGreaterThanOrEqual(3);

      const filtered = await mockDataProvider.salons.getByName('glam stock');
      expect(filtered.some((s) => s.id === 'salon-1')).toBe(true);
    });
  });

  describe('products', () => {
    it('filters products by salonId', async () => {
      const salon1Products = await mockDataProvider.products.getAll('salon-1');
      const salon2Products = await mockDataProvider.products.getAll('salon-2');

      expect(salon1Products.length).toBeGreaterThan(0);
      expect(salon1Products.every((p) => p.salonId === 'salon-1')).toBe(true);
      expect(salon2Products.every((p) => p.salonId === 'salon-2')).toBe(true);
    });

    it('returns low stock products for a salon', async () => {
      const lowStock = await mockDataProvider.products.getLowStock('salon-1');
      expect(lowStock.every((p) => p.stock <= p.minStock && p.salonId === 'salon-1')).toBe(true);
    });

    it('supports creating, updating stock, and deleting a product', async () => {
      const created = await mockDataProvider.products.create({
        name: 'Tinte Demo Test',
        brand: 'GlamTest',
        category: 'Coloración',
        stock: 5,
        minStock: 10,
        unit: 'tubo',
        unitPrice: 12.5,
        expirationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        supplierId: 'supplier-1',
        salonId: 'salon-1',
      } as Parameters<typeof mockDataProvider.products.create>[0]);

      expect(created.id).toBeTruthy();

      const updated = await mockDataProvider.products.updateStock(created.id, 15);
      expect(updated.stock).toBe(15);

      const expiring = await mockDataProvider.products.getExpiringSoon(30, 'salon-1');
      expect(expiring.some((p) => p.id === created.id)).toBe(true);

      const deleted = await mockDataProvider.products.delete(created.id);
      expect(deleted).toBe(true);
      expect(await mockDataProvider.products.getById(created.id)).toBeNull();
    });
  });

  describe('services', () => {
    it('calculates profit margin considering products and labor rate', async () => {
      const services = await mockDataProvider.services.getActive('salon-1');
      expect(services.length).toBeGreaterThan(0);

      const service = services[0];
      const productsCost = service.products.reduce((sum, p) => sum + p.cost, 0);
      const laborCost = (service.duration / 60) * (service.laborRate || 25);
      const expectedMargin = ((service.price - (productsCost + laborCost)) / service.price) * 100;

      const margin = await mockDataProvider.services.calculateProfitMargin(service.id);
      expect(margin).toBeCloseTo(expectedMargin, 5);
    });

    it('returns 0 profit margin for unknown service', async () => {
      expect(await mockDataProvider.services.calculateProfitMargin('non-existent')).toBe(0);
    });
  });

  describe('suppliers', () => {
    it('lists suppliers by salon and resolves supplied products', async () => {
      const suppliers = await mockDataProvider.suppliers.getAll('salon-1');
      expect(suppliers.length).toBeGreaterThan(0);

      const products = await mockDataProvider.suppliers.getProducts(suppliers[0].id);
      expect(Array.isArray(products)).toBe(true);
    });
  });

  describe('users', () => {
    it('authenticates active demo users and rejects invalid or inactive ones', async () => {
      const admin = await mockDataProvider.users.authenticate('admin@glamstock.com', 'admin123');
      expect(admin).not.toBeNull();
      expect(admin?.role).toBe('admin');
      expect(admin?.salonId).toBe('salon-1');

      const wrongPass = await mockDataProvider.users.authenticate('admin@glamstock.com', 'wrong');
      expect(wrongPass).toBeNull();

      const inactive = await mockDataProvider.users.authenticate('inactive@example.com', 'inactive123');
      expect(inactive).toBeNull();
    });
  });

  describe('kpis', () => {
    it('computes dashboard KPIs and monthly metrics for a salon', async () => {
      const kpis = await mockDataProvider.kpis.getDashboardKPIs('salon-1');
      expect(kpis.totalProducts).toBeGreaterThan(0);
      expect(kpis.totalServices).toBeGreaterThan(0);
      expect(kpis.totalSuppliers).toBeGreaterThan(0);
      expect(kpis.monthlyRevenue).toBeGreaterThan(0);
      expect(kpis.profitMargin).toBeGreaterThan(0);

      const revenue = await mockDataProvider.kpis.getMonthlyRevenue('salon-1', 6, 2025);
      const expenses = await mockDataProvider.kpis.getMonthlyExpenses('salon-1', 6, 2025);
      expect(revenue).toBeGreaterThanOrEqual(5000);
      expect(expenses).toBeGreaterThanOrEqual(3000);
    });
  });
});

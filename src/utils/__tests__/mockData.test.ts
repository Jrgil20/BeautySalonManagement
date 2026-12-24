import { describe, it, expect } from 'vitest';
import {
  mockSalons,
  mockUsers,
  mockProducts,
  mockServices,
  mockSuppliers,
} from '../mockData';
import {
  APP_CONFIG,
  DEFAULT_LABOR_RATE_PER_HOUR,
  PRODUCT_CATEGORIES,
  SERVICE_CATEGORIES,
  USER_ROLES,
  VALIDATION_RULES,
} from '../../config/constants';

describe('mockData integrity', () => {
  it('links all mock entities to existing salons', () => {
    const salonIds = new Set(mockSalons.map((s) => s.id));

    expect(mockSalons.length).toBeGreaterThanOrEqual(3);
    expect(mockUsers.every((u) => salonIds.has(u.salonId))).toBe(true);
    expect(mockProducts.every((p) => salonIds.has(p.salonId))).toBe(true);
    expect(mockServices.every((s) => salonIds.has(s.salonId))).toBe(true);
    expect(mockSuppliers.every((s) => salonIds.has(s.salonId))).toBe(true);
  });

  it('includes valid dates and positive prices on products and services', () => {
    for (const product of mockProducts) {
      expect(product.expirationDate).toBeInstanceOf(Date);
      expect(product.unitPrice).toBeGreaterThan(0);
      expect(product.stock).toBeGreaterThanOrEqual(0);
    }

    for (const service of mockServices) {
      expect(service.price).toBeGreaterThan(0);
      expect(service.duration).toBeGreaterThan(0);
    }
  });
});

describe('app constants', () => {
  it('defines Glam Stock metadata and labor rate', () => {
    expect(APP_CONFIG.name).toBe('Glam Stock');
    expect(DEFAULT_LABOR_RATE_PER_HOUR).toBeGreaterThan(0);
    expect(PRODUCT_CATEGORIES.length).toBeGreaterThan(0);
    expect(SERVICE_CATEGORIES.length).toBeGreaterThan(0);
    expect(USER_ROLES.map((r) => r.code)).toContain('admin');
  });

  it('validates email and phone regex rules', () => {
    expect(VALIDATION_RULES.email.pattern.test('admin@glamstock.com')).toBe(true);
    expect(VALIDATION_RULES.email.pattern.test('not-an-email')).toBe(false);
    expect(VALIDATION_RULES.phone.pattern.test('+34 911 234 567')).toBe(true);
    expect(VALIDATION_RULES.phone.pattern.test('abc')).toBe(false);
  });
});

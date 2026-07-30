import '@testing-library/jest-dom';
import * as React from 'react';
import * as util from 'node:util';

// Polyfill for TextEncoder/Decoder which are missing in jsdom
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

if (typeof (global as any).setImmediate === 'undefined') {
  (global as any).setImmediate = (fn: any, ...args: any[]) => setTimeout(fn, 0, ...args);
}
if (typeof (globalThis as any).setImmediate === 'undefined') {
  (globalThis as any).setImmediate = (fn: any, ...args: any[]) => setTimeout(fn, 0, ...args);
}

// Mock Firebase Admin
jest.mock('@/lib/firebase-admin', () => ({
  adminDb: {
    collection: jest.fn(() => ({
      where: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      get: jest.fn(() => Promise.resolve({
        size: 1,
        docs: [
          { id: '1', data: () => ({ name: 'Court A', type: 'Indoor', userId: 'user_123', totalPrice: 500, courtName: 'Alpha Court', courtId: 'court_1', status: 'confirmed' }) }
        ]
      })),
      add: jest.fn(() => Promise.resolve({ id: 'new_id_123' })),
      doc: jest.fn((id) => ({
        id: id || 'mock_doc_id',
        get: jest.fn(() => Promise.resolve({
          exists: true,
          id: id || 'mock_doc_id',
          ref: { update: jest.fn(() => Promise.resolve()) },
          data: () => ({ name: 'Court A', type: 'Indoor', userId: 'user_123', totalPrice: 500, status: 'pending', role: 'user', email: 'test@example.com' })
        })),
        set: jest.fn(() => Promise.resolve()),
        update: jest.fn(() => Promise.resolve()),
        delete: jest.fn(() => Promise.resolve()),
      })),
    })),
    batch: jest.fn(() => ({
      update: jest.fn(),
      commit: jest.fn(() => Promise.resolve()),
    })),
    runTransaction: jest.fn((cb) => cb({
      update: jest.fn(),
      get: jest.fn(() => Promise.resolve({ exists: true, data: () => ({}) })),
    })),
  },
  adminAuth: {
    verifyIdToken: jest.fn(() => Promise.resolve({ uid: 'user_123', email: 'test@example.com' })),
    getUser: jest.fn(() => Promise.resolve({ uid: 'user_123', email: 'test@example.com' })),
    createUser: jest.fn(() => Promise.resolve({ uid: 'user_123' })),
  },
}));

// Mock reservationEngine
jest.mock('@/api/reservationEngine', () => ({
  checkAvailability: jest.fn(() => Promise.resolve({ available: true })),
  calculateReservationPrice: jest.fn(() => Promise.resolve(500)),
}));

// Mock api utils
jest.mock('@/api/utils', () => ({
  auth: (req: any, res: any, next: any) => {
    req.user = { id: 'user_123', role: 'user', email: 'test@example.com' };
    next();
  },
  adminOnly: (req: any, res: any, next: any) => next(),
  staffOnly: (req: any, res: any, next: any) => next(),
  logAction: jest.fn(() => Promise.resolve()),
  handlePagination: (req: any) => ({ page: 1, pageSize: 10, offset: 0 }),
}));

// Mock recharts
jest.mock('recharts', () => {
  const React = require('react');
  const MockComp = ({ children }: any) => React.createElement('div', {}, children);
  return {
    __esModule: true,
    ResponsiveContainer: MockComp,
    AreaChart: MockComp,
    Area: () => React.createElement('div'),
    BarChart: MockComp,
    Bar: () => React.createElement('div'),
    PieChart: MockComp,
    Pie: () => React.createElement('div'),
    XAxis: () => React.createElement('div'),
    YAxis: () => React.createElement('div'),
    CartesianGrid: () => React.createElement('div'),
    Tooltip: () => React.createElement('div'),
    Cell: () => React.createElement('div'),
    defs: () => React.createElement('div'),
    linearGradient: () => React.createElement('div'),
    stop: () => React.createElement('div'),
  };
});

// Mock sonner
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
  },
}));

// Mock motion/react
jest.mock('motion/react', () => {
  const React = require('react');
  const Component = ({ children, initial, animate, transition, whileHover, whileTap, exit, ...props }: any) => 
    React.createElement('div', props, children);
  return {
    motion: {
      div: Component,
      h1: Component,
      p: Component,
      span: Component,
    },
    AnimatePresence: ({ children }: any) => children,
    useScroll: () => ({ scrollYProgress: { onChange: jest.fn() } }),
    useTransform: () => 0,
  };
});

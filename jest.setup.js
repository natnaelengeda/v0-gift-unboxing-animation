import { jest } from "@jest/globals"
import "@testing-library/jest-dom"

// Mock canvas-confetti
jest.mock("canvas-confetti", () => {
  return jest.fn(() => Promise.resolve())
})

// Mock window.matchMedia
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

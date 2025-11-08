import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { UnboxingPage } from "../unboxing-page"
import jest from "jest"

// Mock canvas-confetti to avoid errors in tests
jest.mock("canvas-confetti", () => {
  return jest.fn(() => Promise.resolve())
})

describe("UnboxingPage Component", () => {
  describe("Rendering", () => {
    it("should render the page with title", () => {
      render(<UnboxingPage />)
      expect(screen.getByText(/Unbox Your Gift/i)).toBeInTheDocument()
    })

    it("should render the page with description", () => {
      render(<UnboxingPage />)
      expect(screen.getByText(/interactive experience/i)).toBeInTheDocument()
    })

    it("should render GiftBox component", () => {
      render(<UnboxingPage />)
      const giftBox = screen.getByRole("button")
      expect(giftBox).toBeInTheDocument()
    })

    it("should have proper semantic structure", () => {
      render(<UnboxingPage />)
      const main = screen.getByRole("main")
      expect(main).toBeInTheDocument()
    })
  })

  describe("State Management", () => {
    it("should display motion preference message initially", () => {
      render(<UnboxingPage />)
      expect(screen.getByText(/respects your motion preferences/i)).toBeInTheDocument()
    })

    it("should display gratitude message after opening box", async () => {
      render(<UnboxingPage />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(screen.getByText(/Share the joy/i)).toBeInTheDocument()
      })
    })
  })

  describe("Page Layout", () => {
    it("should have gradient background", () => {
      const { container } = render(<UnboxingPage />)
      const main = screen.getByRole("main")
      expect(main).toHaveClass("bg-gradient-to-br")
    })

    it("should be responsive with proper padding", () => {
      const { container } = render(<UnboxingPage />)
      const main = screen.getByRole("main")
      expect(main).toHaveClass("p-4")
    })

    it("should be centered on page", () => {
      const { container } = render(<UnboxingPage />)
      const main = screen.getByRole("main")
      expect(main).toHaveClass("flex", "flex-col", "items-center", "justify-center")
    })
  })
})

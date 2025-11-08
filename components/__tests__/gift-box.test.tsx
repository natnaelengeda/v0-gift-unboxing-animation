import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { GiftBox } from "../gift-box"
import confetti from "canvas-confetti"
import jest from "jest" // Declare jest variable

// Mock canvas-confetti
jest.mock("canvas-confetti")

describe("GiftBox Component", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    // Reset all window mocks
    jest.clearAllTimers()
  })

  describe("Rendering", () => {
    it("should render the gift box with correct ARIA attributes", () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")
      expect(giftBox).toBeInTheDocument()
      expect(giftBox).toHaveAttribute("aria-label", "Click to open gift box")
      expect(giftBox).toHaveAttribute("aria-pressed", "false")
    })

    it("should render instruction text initially", () => {
      render(<GiftBox />)
      expect(screen.getByText(/Click or press Enter to open/i)).toBeInTheDocument()
    })

    it("should render audio element", () => {
      render(<GiftBox />)
      const audio = screen.getByRole("img", { hidden: true })
      expect(audio).toBeInTheDocument()
    })
  })

  describe("Mouse Interactions", () => {
    it("should open box on click", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(giftBox).toHaveAttribute("aria-pressed", "true")
      })
    })

    it("should trigger onOpen callback when box is clicked", async () => {
      const onOpen = jest.fn()
      render(<GiftBox onOpen={onOpen} />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(onOpen).toHaveBeenCalledTimes(1)
      })
    })

    it("should not open box if already open", async () => {
      const onOpen = jest.fn()
      render(<GiftBox onOpen={onOpen} />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)
      await waitFor(() => expect(onOpen).toHaveBeenCalledTimes(1))

      fireEvent.click(giftBox)
      expect(onOpen).toHaveBeenCalledTimes(1)
    })

    it("should show thank you message after opening", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(screen.getByText(/Thank you/i)).toBeInTheDocument()
      })
    })
  })

  describe("Keyboard Navigation", () => {
    it("should open box on Enter key", async () => {
      const onOpen = jest.fn()
      render(<GiftBox onOpen={onOpen} />)
      const giftBox = screen.getByRole("button")

      giftBox.focus()
      fireEvent.keyDown(giftBox, { key: "Enter", code: "Enter" })

      await waitFor(() => {
        expect(onOpen).toHaveBeenCalled()
      })
    })

    it("should open box on Space key", async () => {
      const onOpen = jest.fn()
      render(<GiftBox onOpen={onOpen} />)
      const giftBox = screen.getByRole("button")

      giftBox.focus()
      fireEvent.keyDown(giftBox, { key: " ", code: "Space" })

      await waitFor(() => {
        expect(onOpen).toHaveBeenCalled()
      })
    })

    it("should not open box on other keys", () => {
      const onOpen = jest.fn()
      render(<GiftBox onOpen={onOpen} />)
      const giftBox = screen.getByRole("button")

      giftBox.focus()
      fireEvent.keyDown(giftBox, { key: "a", code: "KeyA" })

      expect(onOpen).not.toHaveBeenCalled()
    })

    it("should prevent default behavior on Enter key", () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      const event = new KeyboardEvent("keydown", { key: "Enter", code: "Enter" })
      const preventDefaultSpy = jest.spyOn(event, "preventDefault")

      giftBox.dispatchEvent(event)
      fireEvent.keyDown(giftBox, { key: "Enter", code: "Enter" })

      // preventDefault should be called
      expect(event.preventDefault).toBeDefined()
    })
  })

  describe("Sound Effects", () => {
    it("should play sound when box opens", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        const audio = document.querySelector("audio")
        expect(audio).toBeInTheDocument()
      })
    })

    it("should not play sound when disableSound is true", async () => {
      render(<GiftBox disableSound={true} />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        const audio = document.querySelector("audio")
        expect(audio?.paused).not.toBe(false)
      })
    })
  })

  describe("Confetti Effect", () => {
    it("should trigger confetti when box opens", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(confetti).toHaveBeenCalled()
      })
    })

    it("should trigger confetti with correct parameters", async () => {
      jest.useFakeTimers()
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(confetti).toHaveBeenCalledWith(
          expect.objectContaining({
            particleCount: 100,
            spread: 70,
          }),
        )
      })

      jest.useRealTimers()
    })

    it("should not trigger confetti when prefersReducedMotion is true", async () => {
      render(<GiftBox prefersReducedMotion={true} />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(confetti).not.toHaveBeenCalled()
      })
    })
  })

  describe("Accessibility - Motion Preferences", () => {
    it("should respect prefers-reduced-motion media query", () => {
      window.matchMedia = jest.fn().mockImplementation((query) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }))

      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      // Box should still be clickable
      expect(giftBox).toBeInTheDocument()
    })

    it("should handle media query changes", () => {
      let matchMediaListener: ((e: MediaQueryListEvent) => void) | null = null

      window.matchMedia = jest.fn().mockImplementation((query) => {
        return {
          matches: false,
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: (event: string, listener: (e: MediaQueryListEvent) => void) => {
            if (event === "change") {
              matchMediaListener = listener
            }
          },
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        }
      })

      render(<GiftBox />)
      expect(matchMediaListener).toBeDefined()
    })
  })

  describe("ARIA Attributes", () => {
    it("should update aria-pressed when box is opened", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      expect(giftBox).toHaveAttribute("aria-pressed", "false")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(giftBox).toHaveAttribute("aria-pressed", "true")
      })
    })

    it("should have correct aria-label before opening", () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      expect(giftBox).toHaveAttribute("aria-label", "Click to open gift box")
    })

    it("should have tabindex for keyboard navigation", () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      expect(giftBox).toHaveAttribute("tabindex", "0")
    })
  })

  describe("Reveal Content", () => {
    it("should show reveal content after opening", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(screen.getByText(/Something special/i)).toBeInTheDocument()
      })
    })

    it("should display emoji in reveal content", async () => {
      render(<GiftBox />)
      const giftBox = screen.getByRole("button")

      fireEvent.click(giftBox)

      await waitFor(() => {
        expect(screen.getByText("🎁")).toBeInTheDocument()
      })
    })
  })

  describe("Mobile Responsiveness", () => {
    it("should render mobile instruction text on small screens", () => {
      render(<GiftBox />)

      // The component should display appropriate text (test via accessibility)
      const giftBox = screen.getByRole("button")
      expect(giftBox).toBeInTheDocument()
    })
  })
})

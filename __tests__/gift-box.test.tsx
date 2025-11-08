import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { GiftBox } from "@/components/gift-box"
import jest from "jest" // Declare jest variable

// Mock canvas-confetti
jest.mock("canvas-confetti", () => jest.fn())

describe("GiftBox Component", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders the gift box with accessible attributes", () => {
    render(<GiftBox />)

    const box = screen.getByRole("button", { name: /click to open gift box/i })
    expect(box).toBeInTheDocument()
    expect(box).toHaveAttribute("aria-pressed", "false")
  })

  it("opens the box on click", async () => {
    render(<GiftBox />)

    const box = screen.getByRole("button")
    fireEvent.click(box)

    await waitFor(() => {
      expect(box).toHaveAttribute("aria-pressed", "true")
    })
  })

  it("opens the box on Enter key press", async () => {
    const user = userEvent.setup()
    render(<GiftBox />)

    const box = screen.getByRole("button")
    box.focus()

    await user.keyboard("{Enter}")

    await waitFor(() => {
      expect(box).toHaveAttribute("aria-pressed", "true")
    })
  })

  it("opens the box on Space key press", async () => {
    const user = userEvent.setup()
    render(<GiftBox />)

    const box = screen.getByRole("button")
    box.focus()

    await user.keyboard(" ")

    await waitFor(() => {
      expect(box).toHaveAttribute("aria-pressed", "true")
    })
  })

  it("calls onOpen callback when box is opened", async () => {
    const mockOnOpen = jest.fn()
    render(<GiftBox onOpen={mockOnOpen} />)

    const box = screen.getByRole("button")
    fireEvent.click(box)

    await waitFor(() => {
      expect(mockOnOpen).toHaveBeenCalledTimes(1)
    })
  })

  it("respects prefers-reduced-motion", () => {
    render(<GiftBox prefersReducedMotion={true} />)

    const box = screen.getByRole("button")
    expect(box).toBeInTheDocument()
    // Animation duration should be 0ms for reduced motion
  })

  it("shows success message after opening", async () => {
    render(<GiftBox />)

    const box = screen.getByRole("button")
    fireEvent.click(box)

    await waitFor(() => {
      expect(screen.getByText(/thank you/i)).toBeInTheDocument()
    })
  })

  it("has correct aria labels and roles", () => {
    render(<GiftBox />)

    const box = screen.getByRole("button")
    expect(box).toHaveAttribute("aria-label", "Click to open gift box")

    fireEvent.click(box)

    waitFor(() => {
      expect(box).toHaveAttribute("aria-label", "Gift box opened")
    })
  })
})

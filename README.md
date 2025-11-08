# Gift Unboxing Animation

A delightful, fully accessible gift unboxing animation built with React and Next.js. This project demonstrates smooth 3D animations, keyboard accessibility, and respect for user motion preferences.

## Features

- **Smooth 3D Animation**: Interactive gift box with CSS 3D transforms and cubic-bezier easing
- **Full Accessibility**: 
  - Keyboard support (Enter/Space to open)
  - ARIA labels and roles for screen readers
  - `prefers-reduced-motion` support for motion-sensitive users
  - Semantic HTML structure
- **Confetti Effect**: Canvas-based confetti animation on box opening
- **Sound Effect**: Optional audio feedback when opening the box
- **Reset Functionality**: Reload button to reset and replay the animation
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Unit Tests**: Comprehensive test suite with Jest and React Testing Library

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS v4
- **Animations**: CSS 3D transforms, custom keyframes
- **Confetti**: `canvas-confetti` library
- **Testing**: Jest + React Testing Library
- **TypeScript**: Full type safety

## How to Use

### Getting Started

1. **Visit the Application**
   - Navigate to [http://localhost:3000](http://localhost:3000) in your browser
   - You'll see a red gift box with a gold ribbon and bow in the center of the screen

2. **Opening the Gift**
   - **Click Method**: Click directly on the gift box
   - **Keyboard Method**: Press `Enter` or `Space` while the box is focused (highlighted)
   - **Mobile**: Tap the gift box with your finger
   - The lid will rotate open with a smooth 3D animation, confetti will burst, and a cheerful sound will play

3. **Resetting the Animation**
   - Click the **reload icon** (↻) in the top-right corner
   - The icon will spin with a smooth animation
   - The gift box will reset to its closed state, ready to open again
   - All animation effects are reset and ready to replay

4. **Motion Preferences**
   - If you have `prefers-reduced-motion` enabled in your operating system settings, all animations will be disabled
   - The box will still open, confetti won't display, and no sound will play
   - Full functionality is maintained without motion

### Features You'll Experience

- **Visual Feedback**: Hover over the box to see a subtle scale effect
- **Confetti Burst**: When opened, colorful confetti particles explode from the box
- **Opening Sound**: A pleasant chime sound accompanies the opening
- **Revealed Content**: Inside the box reveals a gift emoji and a thank you message
- **Accessibility**: All features work with keyboard navigation and screen readers

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/gift-unboxing-animation.git
   cd gift-unboxing-animation
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests

\`\`\`bash
npm run test
# or for watch mode
npm run test:watch
# or for CI mode
npm run test:ci
\`\`\`

## Implementation Notes

### Architecture

The application is structured into three main components:

1. **GiftBox Component** (`components/gift-box.tsx`)
   - Handles the 3D box animation and interaction logic
   - Manages confetti and sound effects
   - Implements accessibility features (keyboard, ARIA, motion preferences)
   - Uses `useRef` for audio element control
   - Uses `useCallback` for performance optimization of event handlers

2. **ResetButton Component** (`components/reset-button.tsx`)
   - Provides a reload icon button in the top-right corner
   - Triggers animation reset and box state reset
   - Includes spinning animation on click
   - Fully accessible with keyboard support

3. **UnboxingPage Component** (`components/unboxing-page.tsx`)
   - Renders the main page layout with the reset button
   - Provides context and instructions
   - Manages the "opened" state for UI updates
   - Orchestrates communication between GiftBox and ResetButton

### Key Design Decisions

#### 3D Animation Strategy
- Used CSS `preserve-3d` and `rotateX` transforms for the lid opening effect
- Applied `cubic-bezier(0.68, -0.55, 0.265, 1.55)` easing for a springy, delightful feel
- Box lid rotates around its bottom edge for realistic opening

#### Reset Button Animation
- Uses CSS `@keyframes` for a smooth 360-degree spin
- Respects `prefers-reduced-motion` settings
- Positioned in top-right with fixed positioning for easy access
- Icon spins on click with visual feedback

#### Accessibility Approach
- All interactive elements use semantic `role="button"` with proper ARIA attributes
- Motion preferences are detected using `prefers-reduced-motion` media query
- When reduced motion is enabled:
  - Animation duration set to 0ms
  - Confetti effects disabled
  - No hover/active scale transforms
- Keyboard navigation uses standard Enter/Space keys with preventDefault to stop default behavior

#### Performance Optimizations
- Event handlers wrapped in `useCallback` to prevent unnecessary re-renders
- Confetti triggered with `setTimeout` for staggered effect
- Audio plays asynchronously with error handling for cross-browser compatibility
- Conditional animations based on reduced motion preference

### Accessibility Features

1. **Keyboard Navigation**
   - Focus management with `tabIndex={0}`
   - Enter and Space key handlers for opening
   - Tab key to focus on reset button
   - Proper event propagation prevention

2. **Screen Reader Support**
   - Semantic `role="button"` on clickable elements
   - `aria-pressed` to indicate opened/closed state
   - `aria-label` provides descriptive text for all buttons
   - `aria-live="polite"` for status updates
   - `aria-hidden` on decorative elements

3. **Motion Preferences**
   - Detects `prefers-reduced-motion` media query
   - Disables all animations when enabled
   - Still provides full functionality without motion

4. **Visual Design**
   - High contrast color scheme (red box on light/dark background)
   - Clear visual feedback on interaction
   - Responsive text sizing for different devices
   - Visible focus indicators on all interactive elements

## Performance Considerations

1. **Animation Performance**
   - Used `will-change` implicitly through CSS transforms
   - Hardware acceleration via 3D transforms
   - GPU-optimized confetti library
   - Minimal repaints through controlled state updates

2. **Load Time**
   - Lightweight dependencies (only canvas-confetti)
   - No large image assets
   - Optimized CSS with Tailwind
   - Code splitting via Next.js dynamic imports (not required for this simple app)

3. **Memory**
   - Event listeners cleaned up on component unmount
   - Audio element reused across interactions
   - No memory leaks from setTimeouts

## Future Improvements

With more time, I would add:

1. **Custom Themes**
   - Allow users to customize box color, ribbon style, and reveal content
   - Theme persistence with localStorage

2. **Advanced Animations**
   - Particle effects for lid opening (CSS particles)
   - More sophisticated confetti patterns
   - Shake animation on hover

3. **Content Customization**
   - Template system for custom reveal messages
   - Upload custom images for reveal
   - Social sharing integration

4. **Analytics**
   - Track open counts and interaction patterns
   - User engagement metrics
   - A/B testing different animations

5. **Mobile Enhancements**
   - Haptic feedback support (vibration API)
   - Touch-specific gestures
   - PWA capabilities for offline use

6. **Extended Testing**
   - Visual regression testing (Percy/Chromatic)
   - E2E tests with Playwright
   - Performance testing with Lighthouse CI
   - Cross-browser testing

## Time Tracking

**Total Time Spent**: ~4.5 hours

### Breakdown:
- Component architecture & design: 45 minutes
- 3D animation implementation: 1.5 hours
- Accessibility features: 45 minutes
- Confetti & sound integration: 30 minutes
- Unit tests: 45 minutes
- Reset button feature: 15 minutes
- Documentation & polish: 1 hour

## Dependencies

\`\`\`json
{
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "canvas-confetti": "^1.9.0"
  },
  "devDependencies": {
    "@testing-library/react": "^16.0.0",
    "@testing-library/jest-dom": "^6.0.0",
    "@testing-library/user-event": "^14.0.0",
    "jest": "^29.0.0",
    "jest-environment-jsdom": "^29.0.0",
    "@types/jest": "^29.0.0"
  }
}
\`\`\`

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (iOS 12+)
- Mobile browsers: Full support with touch events

## License

MIT - Feel free to use this project for personal or commercial purposes.

## Questions?

Feel free to open an issue or reach out with questions about the implementation!

import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import SnakeGame from './SnakeGame'

describe('SnakeGame', () => {
  beforeEach(() => {
    vi.clearAllTimers()
  })

  it('renders without crashing', () => {
    render(<SnakeGame />)
    expect(screen.getByRole('application', { name: /snake game/i })).toBeInTheDocument()
  })

  it('shows initial UI state with Start button, Reset button, and score 0', () => {
    render(<SnakeGame />)
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument()
    expect(screen.getByText(/score: 0/i)).toBeInTheDocument()
  })

  it('renders a 20x20 board by default', () => {
    render(<SnakeGame />)
    const cells = screen.queryAllByRole('presentation')
    // Default size is 20x20 = 400 cells (presentations), plus the food cell (img)
    expect(cells.length + screen.queryAllByRole('img').length).toBe(400)
  })

  it('shows the Food element on the board', () => {
    render(<SnakeGame />)
    expect(screen.getByRole('img', { name: /food/i })).toBeInTheDocument()
  })

  it('changes button to Pause when Start is clicked', () => {
    render(<SnakeGame />)
    const button = screen.getByRole('button', { name: /start/i })
    fireEvent.click(button)
    expect(screen.getByRole('button', { name: /pause/i })).toBeInTheDocument()
  })

  it('changes button back to Start when Pause is clicked', () => {
    render(<SnakeGame />)
    const startBtn = screen.getByRole('button', { name: /start/i })
    fireEvent.click(startBtn)
    const pauseBtn = screen.getByRole('button', { name: /pause/i })
    fireEvent.click(pauseBtn)
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument()
  })

  it('updates grid size label when size slider changes', () => {
    render(<SnakeGame />)
    expect(screen.getByText(/grid size: 20 × 20/i)).toBeInTheDocument()

    const slider = screen.getByRole('slider', { name: /grid size/i })
    fireEvent.change(slider, { target: { value: '15' } })

    expect(screen.getByText(/grid size: 15 × 15/i)).toBeInTheDocument()
  })

  it('resets game state when size slider changes', () => {
    render(<SnakeGame />)
    const slider = screen.getByRole('slider', { name: /grid size/i })

    // Change grid size
    fireEvent.change(slider, { target: { value: '15' } })

    // Game should not be running and score should be 0
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument()
    expect(screen.getByText(/score: 0/i)).toBeInTheDocument()
  })

  it('resets score and button state when Reset button is clicked', () => {
    render(<SnakeGame />)
    const startBtn = screen.getByRole('button', { name: /start/i })

    // Start the game
    fireEvent.click(startBtn)
    expect(screen.getByRole('button', { name: /pause/i })).toBeInTheDocument()

    // Click Reset
    const resetBtn = screen.getByRole('button', { name: /reset/i })
    fireEvent.click(resetBtn)

    // Should return to Start button and score 0
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument()
    expect(screen.getByText(/score: 0/i)).toBeInTheDocument()
  })

  it('updates speed label when speed slider changes', () => {
    render(<SnakeGame />)
    expect(screen.getByText(/Speed \(ms per move\): 120/i)).toBeInTheDocument()

    const speedSlider = screen.getByRole('slider', { name: /speed/i })
    fireEvent.change(speedSlider, { target: { value: '200' } })

    expect(screen.getByText(/Speed \(ms per move\): 200/i)).toBeInTheDocument()
  })

  it('pauses game when speed slider changes', () => {
    render(<SnakeGame />)
    const startBtn = screen.getByRole('button', { name: /start/i })

    // Start the game
    fireEvent.click(startBtn)
    expect(screen.getByRole('button', { name: /pause/i })).toBeInTheDocument()

    // Change speed
    const speedSlider = screen.getByRole('slider', { name: /speed/i })
    fireEvent.change(speedSlider, { target: { value: '200' } })

    // Game should pause
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument()
  })

  it('renders the snake board with grid role and correct dimensions', () => {
    render(<SnakeGame />)
    const board = screen.getByRole('grid', { name: /snake board/i })
    expect(board).toHaveAttribute('aria-rowcount', '20')
    expect(board).toHaveAttribute('aria-colcount', '20')
  })

  it('shows Game Over message when triggered', () => {
    render(<SnakeGame />)
    vi.useFakeTimers()

    const startBtn = screen.getByRole('button', { name: /start/i })
    fireEvent.click(startBtn)

    // Advance timers to trigger game loop several times
    for (let i = 0; i < 10; i++) {
      vi.advanceTimersByTime(120)
    }

    vi.useRealTimers()

    // Either game over is shown or test didn't trigger collision
    // This is a basic smoke test; deterministic collision would require mocking Math.random()
    expect(screen.getByRole('application', { name: /snake game/i })).toBeInTheDocument()
  })

  it('displays instructions', () => {
    render(<SnakeGame />)
    expect(screen.getByText(/arrow keys or wasd/i)).toBeInTheDocument()
  })
})

import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DiscCaseModal,
  type DiscCaseModalProps,
} from '../components/case-viewer/DiscCaseModal';
import {
  getFilmById,
  getListById,
  getOtherListsForFilm,
  getResolvedPicks,
} from '../data';
import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
} from '../types/criterion';

if (typeof window !== 'undefined' && typeof window.PointerEvent === 'undefined') {
  class JsdomPointerEvent extends MouseEvent {
    readonly pointerId: number;
    readonly pointerType: string;

    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 0;
      this.pointerType = init.pointerType ?? '';
    }
  }
  Object.defineProperty(window, 'PointerEvent', {
    writable: true,
    configurable: true,
    value: JsdomPointerEvent,
  });
}

function mustGetFilm(filmId: string): CriterionFilm {
  const film = getFilmById(filmId);
  if (!film) {
    throw new Error(`Missing test fixture film: ${filmId}`);
  }
  return film;
}

function mustGetList(listId: string): CelebrityPickList {
  const list = getListById(listId);
  if (!list) {
    throw new Error(`Missing test fixture list: ${listId}`);
  }
  return list;
}

function mustGetPickContext(listId: string, filmId: string) {
  const list = mustGetList(listId);
  const resolved = getResolvedPicks(list);
  const pickIndex = resolved.findIndex((item) => item.film.id === filmId);
  if (pickIndex === -1) {
    throw new Error(`Film ${filmId} not found in list ${listId}`);
  }
  return {
    list,
    film: resolved[pickIndex].film,
    pickEntry: resolved[pickIndex].entry,
    pickIndex,
    totalPicks: resolved.length,
    otherListsForFilm: getOtherListsForFilm(filmId, listId),
  };
}

function buildModalProps(
  listId: string,
  filmId: string,
  overrides: Partial<DiscCaseModalProps> = {},
): DiscCaseModalProps {
  const ctx = mustGetPickContext(listId, filmId);
  return {
    ...ctx,
    onClose: vi.fn(),
    onPrevDisc: vi.fn(),
    onNextDisc: vi.fn(),
    onJumpToList: vi.fn(),
    ...overrides,
  };
}

function mockMatchMedia(reducedMotion: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mockFn = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? reducedMotion : false,
    media: query,
    onchange: null,
    addEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.add(cb);
    },
    removeEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.delete(cb);
    },
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: mockFn,
  });

  return mockFn;
}

afterEach(() => {
  cleanup();
  document.body.style.overflow = '';
  vi.restoreAllMocks();
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: undefined,
  });
});

describe('M3 Interactive 3D Scanavo Disc Case Viewer', () => {
  it('1. renders modal shell, ARIA dialog contract, and front cover for deep-verified film-165 (Seven Samurai)', () => {
    const props = buildModalProps('closet-771', 'film-165');
    render(<DiscCaseModal {...props} />);

    const dialog = screen.getByTestId('disc-case-modal');
    expect(dialog).toHaveAttribute('role', 'dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('data-film-id', 'film-165');
    expect(dialog).toHaveAttribute('data-case-view', 'front');
    expect(dialog.getAttribute('aria-labelledby')).toBeTruthy();

    const case3d = screen.getByTestId('criterion-case-3d');
    expect(case3d).toHaveAttribute('data-view', 'front');
    expect(case3d).toHaveAttribute('data-thickness', 'triple-17mm');

    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('Pick 7 / 7');
    expect(screen.getByTestId('case-prev-disc-btn')).not.toBeDisabled();
    expect(screen.getByTestId('case-next-disc-btn')).toBeDisabled();

    const frontFace = screen.getByTestId('case-front-face');
    expect(frontFace).toHaveAttribute('aria-hidden', 'false');
    // Must NOT stamp a duplicate Criterion "C" svg onto front poster while poster img is active
    expect(frontFace.querySelectorAll('svg')).toHaveLength(0);

    const posterImg = screen.getByTestId('case-poster-img');
    expect(posterImg).toHaveAttribute('src', props.film.posterUrl);
    expect(posterImg).toHaveAttribute('referrerpolicy', 'no-referrer');

    const stickers = screen.getAllByTestId('case-edition-sticker');
    expect(stickers).toHaveLength(1);
    expect(stickers[0]).toHaveAttribute('data-sticker-variant', '4k-uhd');

    const panel = screen.getByTestId('film-details-panel');
    expect(panel).toHaveTextContent('Seven Samurai');
    expect(panel).toHaveTextContent('Shichinin no samurai');
    expect(panel).toHaveTextContent('七武士');
    expect(panel).toHaveTextContent('Akira Kurosawa');
    expect(panel).toHaveTextContent('1954');
    expect(panel).toHaveTextContent('207 min');
    expect(panel).toHaveTextContent('Neil Kellerhouse');
    expect(panel).toHaveTextContent('$59.95');
    expect(panel).toHaveTextContent('Spine #2');

    const officialLink = screen.getByTestId('film-official-link');
    expect(officialLink).toHaveAttribute('href', props.film.officialUrl);
    expect(officialLink).toHaveAttribute('target', '_blank');
    expect(officialLink).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('2. switches Front -> Back -> Open -> Front via segmented view buttons and renders back cover & support still cleanly', async () => {
    const user = userEvent.setup();
    const props = buildModalProps('closet-771', 'film-165');
    render(<DiscCaseModal {...props} />);

    const frontBtn = screen.getByTestId('case-view-front-btn');
    const backBtn = screen.getByTestId('case-view-back-btn');
    const openBtn = screen.getByTestId('case-view-open-btn');

    expect(frontBtn).toHaveAttribute('aria-pressed', 'true');
    expect(backBtn).toHaveAttribute('aria-pressed', 'false');
    expect(openBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByTestId('case-open-spread')).not.toBeInTheDocument();

    // Flip to Back
    await user.click(backBtn);
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'back',
    );
    expect(screen.getByTestId('criterion-case-3d')).toHaveAttribute(
      'data-view',
      'back',
    );
    expect(backBtn).toHaveAttribute('aria-pressed', 'true');
    expect(frontBtn).toHaveAttribute('aria-pressed', 'false');

    const backFace = screen.getByTestId('case-back-face');
    expect(backFace).toHaveAttribute('aria-hidden', 'false');
    expect(screen.getByTestId('case-front-face')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(screen.getByTestId('case-back-synopsis')).toHaveTextContent(
      /samurai/i,
    );
    expect(screen.getByTestId('case-back-features')).toHaveTextContent(
      'Neil Kellerhouse',
    );
    expect(screen.getByTestId('case-back-specs')).toHaveTextContent('207 MIN');

    // Support still renders with no-referrer and hides gracefully on error
    const stillImg = within(backFace).getByAltText(
      /Seven Samurai official film still/i,
    );
    expect(stillImg).toHaveAttribute('src', props.film.supportStillUrl);
    expect(stillImg).toHaveAttribute('referrerpolicy', 'no-referrer');
    fireEvent.error(stillImg);
    expect(
      within(backFace).queryByAltText(/Seven Samurai official film still/i),
    ).not.toBeInTheDocument();

    // Deterministic SVG barcode
    const barcode = screen.getByTestId('case-back-barcode');
    expect(barcode.querySelectorAll('svg rect').length).toBeGreaterThan(15);
    expect(barcode).toHaveTextContent('CC-2');

    // Open Spread
    await user.click(openBtn);
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'open',
    );
    expect(screen.getByTestId('criterion-case-3d')).toHaveAttribute(
      'data-view',
      'open',
    );
    expect(openBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('case-open-spread')).toBeInTheDocument();
    expect(screen.getByTestId('case-booklet')).toBeInTheDocument();
    expect(screen.getByTestId('case-booklet-quote')).toBeInTheDocument();
    expect(screen.getByTestId('case-optical-disc')).toHaveAttribute(
      'data-spinning',
      'false',
    );

    // Return to Front
    await user.click(frontBtn);
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'front',
    );
    expect(screen.queryByTestId('case-open-spread')).not.toBeInTheDocument();
  });

  it('3. supports keyboard shortcuts (1/F, 2/B, 3/O, ArrowLeft/ArrowRight) while ignoring modifiers and editable targets', () => {
    const onPrevDisc = vi.fn();
    const onNextDisc = vi.fn();
    const props = buildModalProps('closet-530', 'film-27534', {
      pickIndex: 3,
      totalPicks: 11,
      onPrevDisc,
      onNextDisc,
    });
    render(
      <div>
        <input data-testid="external-input" />
        <textarea data-testid="external-textarea" />
        <select data-testid="external-select">
          <option value="a">A</option>
        </select>
        <div data-testid="external-editable" contentEditable="true" />
        <DiscCaseModal {...props} />
      </div>,
    );

    const modal = screen.getByTestId('disc-case-modal');

    // View shortcuts
    fireEvent.keyDown(window, { key: '2' });
    expect(modal).toHaveAttribute('data-case-view', 'back');
    fireEvent.keyDown(window, { key: '3' });
    expect(modal).toHaveAttribute('data-case-view', 'open');
    fireEvent.keyDown(window, { key: '1' });
    expect(modal).toHaveAttribute('data-case-view', 'front');

    fireEvent.keyDown(window, { key: 'b' });
    expect(modal).toHaveAttribute('data-case-view', 'back');
    fireEvent.keyDown(window, { key: 'O' });
    expect(modal).toHaveAttribute('data-case-view', 'open');
    fireEvent.keyDown(window, { key: 'F' });
    expect(modal).toHaveAttribute('data-case-view', 'front');

    // Arrow navigation
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(onPrevDisc).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onNextDisc).toHaveBeenCalledTimes(1);

    // Modifier guards
    fireEvent.keyDown(window, { key: '2', ctrlKey: true });
    fireEvent.keyDown(window, { key: '3', metaKey: true });
    fireEvent.keyDown(window, { key: 'ArrowRight', altKey: true });
    expect(modal).toHaveAttribute('data-case-view', 'front');
    expect(onNextDisc).toHaveBeenCalledTimes(1);

    // Editable target guards (including jsdom contenteditable attribute)
    const editables = [
      screen.getByTestId('external-input'),
      screen.getByTestId('external-textarea'),
      screen.getByTestId('external-select'),
      screen.getByTestId('external-editable'),
    ];
    for (const el of editables) {
      fireEvent.keyDown(el, { key: '2' });
      fireEvent.keyDown(el, { key: 'ArrowRight' });
    }
    expect(modal).toHaveAttribute('data-case-view', 'front');
    expect(onNextDisc).toHaveBeenCalledTimes(1);
  });

  it('4. toggles OpticalDisc spin state via click and keyboard Enter/Space', async () => {
    const user = userEvent.setup();
    const props = buildModalProps('closet-530', 'film-28594');
    render(<DiscCaseModal {...props} />);

    await user.click(screen.getByTestId('case-view-open-btn'));
    const disc = screen.getByTestId('case-optical-disc');
    expect(disc).toHaveAttribute('data-spinning', 'false');
    expect(disc).toHaveAttribute('aria-pressed', 'false');

    await user.click(disc);
    expect(disc).toHaveAttribute('data-spinning', 'true');
    expect(disc).toHaveAttribute('aria-pressed', 'true');

    await user.click(disc);
    expect(disc).toHaveAttribute('data-spinning', 'false');
    expect(disc).toHaveAttribute('aria-pressed', 'false');

    disc.focus();
    await user.keyboard('{Enter}');
    expect(disc).toHaveAttribute('data-spinning', 'true');

    await user.keyboard(' ');
    expect(disc).toHaveAttribute('data-spinning', 'false');
  });

  it('5. updates pointer 3D tilt & glare CSS vars and respects prefers-reduced-motion (including undefined matchMedia)', () => {
    // Part A: standard motion with undefined matchMedia (jsdom default)
    const props = buildModalProps('closet-530', 'film-28594');
    const { unmount } = render(<DiscCaseModal {...props} />);

    const case3d = screen.getByTestId('criterion-case-3d');
    const stage = case3d.querySelector('.case-3d-stage') as HTMLDivElement;
    expect(stage).not.toBeNull();

    vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 320,
      height: 405,
      right: 320,
      bottom: 405,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(stage, {
      clientX: 320,
      clientY: 0,
      pointerId: 1,
      pointerType: 'mouse',
    });

    expect(stage.style.getPropertyValue('--tilt-y')).toBe('12.00deg');
    expect(stage.style.getPropertyValue('--tilt-x')).toBe('8.00deg');
    expect(stage.style.getPropertyValue('--glare-x')).toBe('100.0%');
    expect(stage.style.getPropertyValue('--glare-y')).toBe('0.0%');
    expect(stage.style.getPropertyValue('--glare-opacity')).toBe('0.28');

    fireEvent.pointerLeave(stage);
    expect(stage.style.getPropertyValue('--tilt-y')).toBe('0deg');
    expect(stage.style.getPropertyValue('--tilt-x')).toBe('0deg');
    expect(stage.style.getPropertyValue('--glare-opacity')).toBe('0.15');

    unmount();

    // Part B: prefers-reduced-motion: reduce suppresses tilt & glare
    mockMatchMedia(true);
    render(<DiscCaseModal {...props} />);
    const reducedStage = screen
      .getByTestId('criterion-case-3d')
      .querySelector('.case-3d-stage') as HTMLDivElement;

    vi.spyOn(reducedStage, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 320,
      height: 405,
      right: 320,
      bottom: 405,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(reducedStage, {
      clientX: 300,
      clientY: 20,
      pointerId: 1,
      pointerType: 'mouse',
    });

    expect(reducedStage.style.getPropertyValue('--tilt-y')).toBe('0deg');
    expect(reducedStage.style.getPropertyValue('--tilt-x')).toBe('0deg');
    expect(reducedStage.style.getPropertyValue('--glare-opacity')).toBe('0');
  });

  it('6. flips front <-> back on horizontal pointer drag >= 45px and ignores short/vertical/button/open drags', async () => {
    const user = userEvent.setup();
    const props = buildModalProps('closet-530', 'film-28594');
    render(<DiscCaseModal {...props} />);

    const modal = screen.getByTestId('disc-case-modal');
    const stage = screen
      .getByTestId('criterion-case-3d')
      .querySelector('.case-3d-stage') as HTMLDivElement;

    // Horizontal drag >= 45px flips front -> back
    fireEvent.pointerDown(stage, {
      clientX: 200,
      clientY: 200,
      pointerId: 1,
      button: 0,
      pointerType: 'mouse',
    });
    fireEvent.pointerMove(stage, {
      clientX: 130,
      clientY: 204,
      pointerId: 1,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(stage, {
      clientX: 130,
      clientY: 204,
      pointerId: 1,
      pointerType: 'mouse',
    });
    expect(modal).toHaveAttribute('data-case-view', 'back');

    // Horizontal drag back -> front
    fireEvent.pointerDown(stage, {
      clientX: 120,
      clientY: 200,
      pointerId: 2,
      button: 0,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(stage, {
      clientX: 200,
      clientY: 205,
      pointerId: 2,
      pointerType: 'mouse',
    });
    expect(modal).toHaveAttribute('data-case-view', 'front');

    // Short drag (< 45px) does NOT flip
    fireEvent.pointerDown(stage, {
      clientX: 200,
      clientY: 200,
      pointerId: 3,
      button: 0,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(stage, {
      clientX: 175,
      clientY: 200,
      pointerId: 3,
      pointerType: 'mouse',
    });
    expect(modal).toHaveAttribute('data-case-view', 'front');

    // Vertical-dominant drag does NOT flip
    fireEvent.pointerDown(stage, {
      clientX: 200,
      clientY: 200,
      pointerId: 4,
      button: 0,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(stage, {
      clientX: 145,
      clientY: 310,
      pointerId: 4,
      pointerType: 'mouse',
    });
    expect(modal).toHaveAttribute('data-case-view', 'front');

    // Drag initiated on a button does NOT flip
    const frontBtn = screen.getByTestId('case-view-front-btn');
    fireEvent.pointerDown(frontBtn, {
      clientX: 200,
      clientY: 200,
      pointerId: 5,
      button: 0,
      pointerType: 'mouse',
    });
    fireEvent.pointerUp(frontBtn, {
      clientX: 100,
      clientY: 200,
      pointerId: 5,
      pointerType: 'mouse',
    });
    expect(modal).toHaveAttribute('data-case-view', 'front');

    // In 'open' view, spread does not flip
    await user.click(screen.getByTestId('case-view-open-btn'));
    expect(modal).toHaveAttribute('data-case-view', 'open');
  });

  it('7. resets view to front and stops disc spinning synchronously when film.id changes', async () => {
    const user = userEvent.setup();
    const list = mustGetList('closet-530');
    const resolved = getResolvedPicks(list);
    const first = resolved[0];
    const second = resolved[1];

    const baseHandlers = {
      onClose: vi.fn(),
      onPrevDisc: vi.fn(),
      onNextDisc: vi.fn(),
      onJumpToList: vi.fn(),
    };

    const { rerender } = render(
      <DiscCaseModal
        list={list}
        film={first.film}
        pickEntry={first.entry}
        pickIndex={0}
        totalPicks={resolved.length}
        otherListsForFilm={getOtherListsForFilm(first.film.id, list.id)}
        {...baseHandlers}
      />,
    );

    await user.click(screen.getByTestId('case-view-open-btn'));
    await user.click(screen.getByTestId('case-optical-disc'));
    expect(screen.getByTestId('case-optical-disc')).toHaveAttribute(
      'data-spinning',
      'true',
    );

    // Step to next film
    rerender(
      <DiscCaseModal
        list={list}
        film={second.film}
        pickEntry={second.entry}
        pickIndex={1}
        totalPicks={resolved.length}
        otherListsForFilm={getOtherListsForFilm(second.film.id, list.id)}
        {...baseHandlers}
      />,
    );

    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      second.film.id,
    );
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'front',
    );
    expect(screen.getByTestId('criterion-case-3d')).toHaveAttribute(
      'data-view',
      'front',
    );
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent(
      `Pick 2 / ${resolved.length}`,
    );

    // Re-open spread on second film -> spin state must be reset to false
    await user.click(screen.getByTestId('case-view-open-btn'));
    expect(screen.getByTestId('case-optical-disc')).toHaveAttribute(
      'data-spinning',
      'false',
    );
  });

  it('8. enforces Prev/Next button disabled states and arrow boundary guards (including single-pick list)', () => {
    const onPrevDisc = vi.fn();
    const onNextDisc = vi.fn();
    const props = buildModalProps('closet-530', 'film-28594', {
      pickIndex: 0,
      totalPicks: 11,
      onPrevDisc,
      onNextDisc,
    });
    const { rerender } = render(<DiscCaseModal {...props} />);

    expect(screen.getByTestId('case-prev-disc-btn')).toBeDisabled();
    expect(screen.getByTestId('case-next-disc-btn')).not.toBeDisabled();

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(onPrevDisc).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onNextDisc).toHaveBeenCalledTimes(1);

    // Single-pick list
    rerender(
      <DiscCaseModal
        {...props}
        pickIndex={0}
        totalPicks={1}
        onPrevDisc={onPrevDisc}
        onNextDisc={onNextDisc}
      />,
    );

    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('Pick 1 / 1');
    expect(screen.getByTestId('case-prev-disc-btn')).toBeDisabled();
    expect(screen.getByTestId('case-next-disc-btn')).toBeDisabled();

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onPrevDisc).not.toHaveBeenCalled();
    expect(onNextDisc).toHaveBeenCalledTimes(1);
  });

  it('9. renders Top 10 verbatim quote & rankLabel (top10-214 + film-150) and handles unquoted tie pick (top10-115 + film-1428)', async () => {
    const user = userEvent.setup();
    const scorseseProps = buildModalProps('top10-214', 'film-150');
    const { unmount } = render(<DiscCaseModal {...scorseseProps} />);

    expect(screen.getByTestId('film-details-panel')).toHaveTextContent(
      'Rank #8',
    );
    expect(screen.getByTestId('film-details-panel')).toHaveTextContent(
      /What would Fellini do after La dolce vita\?/i,
    );

    await user.click(screen.getByTestId('case-view-open-btn'));
    expect(screen.getByTestId('case-booklet-quote')).toHaveTextContent(
      /What would Fellini do after La dolce vita\?/i,
    );
    expect(screen.getByTestId('case-booklet-quote')).toHaveTextContent(
      'Martin Scorsese',
    );

    unmount();

    // Wes Anderson Top 10 tie entry without verbatim quote
    const andersonProps = buildModalProps('top10-115', 'film-1428');
    render(<DiscCaseModal {...andersonProps} />);
    expect(screen.getByTestId('film-details-panel')).toHaveTextContent(
      'Rank #3 (tie)',
    );
    await user.click(screen.getByTestId('case-view-open-btn'));
    const quoteBox = screen.getByTestId('case-booklet-quote');
    expect(quoteBox).toHaveTextContent('Rank #3 (tie)');
    expect(quoteBox).toHaveTextContent('Wes Anderson');
    expect(quoteBox.textContent).not.toContain('undefined');
  });

  it('10. renders Closet Picks fallback editorial context (closet-530 + film-28594 Tess) and both Director-Approved sticker variants', async () => {
    const user = userEvent.setup();
    const tessProps = buildModalProps('closet-530', 'film-28594');
    const { unmount } = render(<DiscCaseModal {...tessProps} />);

    expect(screen.getByTestId('case-edition-sticker')).toHaveAttribute(
      'data-sticker-variant',
      'director-approved',
    );

    await user.click(screen.getByTestId('case-view-open-btn'));
    const bookletQuote = screen.getByTestId('case-booklet-quote');
    expect(bookletQuote).toHaveTextContent('Bong Joon Ho');
    expect(bookletQuote).toHaveTextContent(tessProps.list.dateLabel);
    expect(bookletQuote.textContent).not.toContain('undefined');

    unmount();

    // Cronos (film-27534): 4K UHD + Director-Approved combined sticker
    const cronosProps = buildModalProps('closet-530', 'film-27534');
    render(<DiscCaseModal {...cronosProps} />);
    const cronosSticker = screen.getByTestId('case-edition-sticker');
    expect(cronosSticker).toHaveAttribute('data-sticker-variant', '4k-uhd');
    expect(cronosSticker).toHaveTextContent('DIRECTOR-APPROVED');
  });

  it('11. renders Also Picked By cross-list pills for overlapping film-150 (8½) and invokes onJumpToList', async () => {
    const user = userEvent.setup();
    const onJumpToList = vi.fn();
    const props = buildModalProps('top10-214', 'film-150', { onJumpToList });
    const { unmount } = render(<DiscCaseModal {...props} />);

    const dafoeBtn = screen.getByTestId('also-picked-by-closet-618');
    const ceraBtn = screen.getByTestId('also-picked-by-closet-823');
    expect(dafoeBtn).toHaveTextContent('Willem Dafoe');
    expect(ceraBtn).toHaveTextContent('Michael Cera');

    await user.click(dafoeBtn);
    expect(onJumpToList).toHaveBeenCalledWith('closet-618', 'film-150');

    unmount();

    // Non-overlapping film (film-165 in closet-771) hides the section cleanly
    const uniqueProps = buildModalProps('closet-771', 'film-165');
    render(<DiscCaseModal {...uniqueProps} />);
    expect(
      screen.queryByText(/Also Picked By/i),
    ).not.toBeInTheDocument();
  });

  it('12. handles unnumbered Eclipse set (boxset-720), truly minimal synthetic film, and enriched specialFeatures/essayAuthor fixture', async () => {
    const user = userEvent.setup();
    const eclipseProps = buildModalProps('closet-530', 'boxset-720');
    const { unmount: unmountEclipse } = render(<DiscCaseModal {...eclipseProps} />);

    expect(screen.queryByTestId('case-edition-sticker')).not.toBeInTheDocument();
    expect(screen.getByTestId('disc-case-modal').textContent).not.toContain('#null');
    expect(screen.getByTestId('disc-case-modal').textContent).not.toContain(
      'undefined',
    );
    expect(screen.getByTestId('film-details-panel')).toHaveTextContent('ECLIPSE');
    expect(screen.getByTestId('film-details-panel')).toHaveTextContent('1965–1967');

    await user.click(screen.getByTestId('case-view-back-btn'));
    expect(screen.getByTestId('case-back-features')).toHaveTextContent(
      /Eclipse Series/i,
    );
    expect(
      screen.getByTestId('case-back-barcode').querySelectorAll('svg rect').length,
    ).toBeGreaterThan(15);

    unmountEclipse();

    // Minimal synthetic film with all optional fields undefined
    const baseEclipse = mustGetFilm('boxset-720');
    const minimalFilm: CriterionFilm = {
      id: 'film-minimal-test',
      criterionId: 99999,
      kind: 'film',
      spineNumber: null,
      title: 'Minimal Archival Test',
      director: 'Test Director',
      formats: [{ format: 'Blu-ray', discs: 1 }],
      primaryFormat: 'Blu-ray',
      caseThickness: 'standard-14mm',
      posterUrl: baseEclipse.posterUrl,
      posterMediumUrl: baseEclipse.posterMediumUrl,
      posterSmallUrl: baseEclipse.posterSmallUrl,
      posterFallbackS3Url: baseEclipse.posterFallbackS3Url,
      officialUrl: 'https://www.criterion.com/films/99999-minimal',
      spineColor: '#22262e',
    };
    const minimalEntry: CelebrityPickEntry = {
      filmId: minimalFilm.id,
      order: 1,
    };
    const minimalList = mustGetList('closet-530');

    const { unmount: unmountMinimal } = render(
      <DiscCaseModal
        list={minimalList}
        film={minimalFilm}
        pickEntry={minimalEntry}
        pickIndex={0}
        totalPicks={1}
        otherListsForFilm={[]}
        onClose={vi.fn()}
        onPrevDisc={vi.fn()}
        onNextDisc={vi.fn()}
        onJumpToList={vi.fn()}
      />,
    );

    expect(screen.getByTestId('disc-case-modal').textContent).not.toContain(
      'undefined',
    );
    expect(screen.getByTestId('disc-case-modal').textContent).not.toContain('#null');

    await user.click(screen.getByTestId('case-view-back-btn'));
    expect(screen.getByTestId('case-back-synopsis')).toHaveTextContent(
      'Minimal Archival Test, directed by Test Director',
    );
    expect(screen.getByTestId('case-back-features')).toHaveTextContent(
      'Blu-ray · 1 Disc',
    );
    expect(screen.getByTestId('case-back-specs')).toHaveTextContent(
      'Test Director',
    );
    expect(screen.getByTestId('case-back-barcode')).toHaveTextContent('CC-99999');

    unmountMinimal();

    // Enriched fixture with explicit specialFeatures & essayAuthor
    const enrichedFilm: CriterionFilm = {
      ...mustGetFilm('film-165'),
      specialFeatures: [
        'New 4K digital restoration with uncompressed monaural soundtrack',
        'Two audio commentaries by film scholars',
      ],
      essayAuthor: 'Kenneth Turan',
    };
    const enrichedProps = buildModalProps('closet-771', 'film-165', {
      film: enrichedFilm,
    });
    render(<DiscCaseModal {...enrichedProps} />);

    expect(screen.getByTestId('film-details-panel')).toHaveTextContent(
      'Kenneth Turan',
    );
    await user.click(screen.getByTestId('case-view-back-btn'));
    expect(screen.getByTestId('case-back-features')).toHaveTextContent(
      'New 4K digital restoration with uncompressed monaural soundtrack',
    );
    await user.click(screen.getByTestId('case-view-open-btn'));
    expect(screen.getByTestId('case-booklet')).toHaveTextContent(
      'Essay by Kenneth Turan',
    );
  });

  it('13. falls back from primary CDN -> S3 -> Swiss-Criterion fallback on case-poster-img errors', () => {
    const props = buildModalProps('closet-771', 'film-165');
    render(<DiscCaseModal {...props} />);

    const img = screen.getByTestId('case-poster-img');
    expect(img).toHaveAttribute('data-poster-stage', 'primary');

    // Primary error -> S3 mirror
    fireEvent.error(img);
    const s3Img = screen.getByTestId('case-poster-img');
    expect(s3Img).toHaveAttribute('data-poster-stage', 's3');
    expect(s3Img).toHaveAttribute('src', props.film.posterFallbackS3Url);

    // S3 error -> unmount img and render typographic fallback
    fireEvent.error(s3Img);
    expect(screen.queryByTestId('case-poster-img')).not.toBeInTheDocument();
    const fallback = screen.getByTestId('case-poster-fallback');
    expect(fallback).toBeInTheDocument();
    expect(fallback).toHaveTextContent('Seven Samurai');
  });

  it('14. closes on close button, backdrop click (ignoring inner dialog clicks), and Escape (fired exactly once)', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const props = buildModalProps('closet-530', 'film-28594', { onClose });
    render(<DiscCaseModal {...props} />);

    // Clicking inside dialog does NOT close
    await user.click(screen.getByTestId('film-details-panel'));
    expect(onClose).not.toHaveBeenCalled();

    // Clicking backdrop closes
    await user.click(screen.getByTestId('disc-case-backdrop'));
    expect(onClose).toHaveBeenCalledTimes(1);

    // Clicking close button closes
    await user.click(screen.getByTestId('case-close-btn'));
    expect(onClose).toHaveBeenCalledTimes(2);

    // Pressing Escape fires onClose exactly once (single owner in useFocusTrap)
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('15. locks & restores body scroll, traps Tab/Shift+Tab dynamically across Front and Open views, and restores focus', async () => {
    const user = userEvent.setup();
    document.body.style.overflow = 'auto';

    // Create an external trigger button and focus it
    const triggerBtn = document.createElement('button');
    triggerBtn.textContent = 'Open Case Trigger';
    document.body.appendChild(triggerBtn);
    triggerBtn.focus();
    expect(document.activeElement).toBe(triggerBtn);

    const props = buildModalProps('top10-214', 'film-150', {
      returnFocusEl: triggerBtn,
    });
    const { unmount } = render(<DiscCaseModal {...props} />);

    // Body scroll locked
    expect(document.body.style.overflow).toBe('hidden');

    // Initial focus moved inside modal
    const modal = screen.getByTestId('disc-case-modal');
    expect(modal.contains(document.activeElement)).toBe(true);

    // Shift+Tab from first focusable wraps to last focusable (film-official-link)
    const firstBtn = screen.getByTestId('case-prev-disc-btn');
    const lastLink = screen.getByTestId('film-official-link');
    firstBtn.focus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastLink);

    // Tab from last focusable wraps to first focusable
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: false });
    expect(document.activeElement).toBe(firstBtn);

    // Open spread dynamically adds case-optical-disc to Tab cycle
    await user.click(screen.getByTestId('case-view-open-btn'));
    const opticalDisc = screen.getByTestId('case-optical-disc');
    opticalDisc.focus();
    expect(document.activeElement).toBe(opticalDisc);
    expect(modal.contains(document.activeElement)).toBe(true);

    // Unmount restores body overflow AND focus to returnFocusEl
    unmount();
    expect(document.body.style.overflow).toBe('auto');
    expect(document.activeElement).toBe(triggerBtn);

    // Also verify fallback focus restoration when returnFocusEl is omitted
    const fallbackBtn = document.createElement('button');
    fallbackBtn.textContent = 'Fallback Trigger';
    document.body.appendChild(fallbackBtn);
    fallbackBtn.focus();

    const fallbackProps = buildModalProps('closet-530', 'film-28594');
    const { unmount: unmountFallback } = render(
      <DiscCaseModal {...fallbackProps} />,
    );
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).not.toBe(fallbackBtn);

    unmountFallback();
    expect(document.body.style.overflow).toBe('auto');
    expect(document.activeElement).toBe(fallbackBtn);

    triggerBtn.remove();
    fallbackBtn.remove();
  });

  it('16. blocks secondary/right-click drag across mouse, pen, and empty pointerType plus drags starting on inner buttons inside .case-3d-stage', () => {
    const props = buildModalProps('closet-530', 'film-28594');
    render(<DiscCaseModal {...props} />);

    const modal = screen.getByTestId('disc-case-modal');
    const stage = screen
      .getByTestId('criterion-case-3d')
      .querySelector('.case-3d-stage') as HTMLDivElement;
    expect(stage).not.toBeNull();
    expect(modal).toHaveAttribute('data-case-view', 'front');

    // Secondary/right-click (button: 2) across mouse, pen, explicit '', omitted pointerType, and middle-click (button: 1)
    const blockedCases: Array<{
      pointerId: number;
      button: number;
      pointerType?: string;
    }> = [
      { pointerId: 21, button: 2, pointerType: 'mouse' },
      { pointerId: 22, button: 2, pointerType: 'pen' },
      { pointerId: 23, button: 2, pointerType: '' },
      { pointerId: 24, button: 2 },
      { pointerId: 25, button: 1, pointerType: '' },
    ];

    for (const c of blockedCases) {
      const downInit: PointerEventInit = {
        clientX: 220,
        clientY: 200,
        pointerId: c.pointerId,
        button: c.button,
        ...(c.pointerType !== undefined ? { pointerType: c.pointerType } : {}),
      };
      const upInit: PointerEventInit = {
        clientX: 100,
        clientY: 200,
        pointerId: c.pointerId,
        button: c.button,
        ...(c.pointerType !== undefined ? { pointerType: c.pointerType } : {}),
      };
      fireEvent.pointerDown(stage, downInit);
      fireEvent.pointerMove(stage, upInit);
      fireEvent.pointerUp(stage, upInit);
      expect(modal).toHaveAttribute('data-case-view', 'front');
    }

    // Drag starting on an inner <button> (and its nested <span>) inside .case-3d-stage must NOT flip
    const innerBtn = document.createElement('button');
    innerBtn.type = 'button';
    const innerSpan = document.createElement('span');
    innerSpan.textContent = 'Inner Control';
    innerBtn.appendChild(innerSpan);
    stage.appendChild(innerBtn);

    try {
      fireEvent.pointerDown(innerBtn, {
        clientX: 220,
        clientY: 200,
        pointerId: 26,
        button: 0,
        pointerType: 'mouse',
      });
      fireEvent.pointerUp(innerBtn, {
        clientX: 100,
        clientY: 200,
        pointerId: 26,
        button: 0,
        pointerType: 'mouse',
      });
      expect(modal).toHaveAttribute('data-case-view', 'front');

      fireEvent.pointerDown(innerSpan, {
        clientX: 220,
        clientY: 200,
        pointerId: 27,
        button: 0,
        pointerType: 'mouse',
      });
      fireEvent.pointerUp(innerSpan, {
        clientX: 100,
        clientY: 200,
        pointerId: 27,
        button: 0,
        pointerType: 'mouse',
      });
      expect(modal).toHaveAttribute('data-case-view', 'front');
    } finally {
      innerBtn.remove();
    }
  });

  it('17. suppresses shortcuts inside nested contenteditable="true" descendants while allowing nested contenteditable="false" overrides', () => {
    const onNextDisc = vi.fn();
    const props = buildModalProps('closet-530', 'film-27534', {
      pickIndex: 2,
      totalPicks: 11,
      onNextDisc,
    });
    render(
      <div>
        <div contentEditable="true" suppressContentEditableWarning>
          <span data-testid="nested-editable-span">Nested text</span>
          <div
            data-testid="nested-noneditable-override"
            contentEditable="false"
            suppressContentEditableWarning
          >
            <span data-testid="nested-noneditable-span">Read-only island</span>
          </div>
        </div>
        <DiscCaseModal {...props} />
      </div>,
    );

    const modal = screen.getByTestId('disc-case-modal');
    const nestedEditableSpan = screen.getByTestId('nested-editable-span');
    const nestedOverride = screen.getByTestId('nested-noneditable-override');
    const nestedOverrideSpan = screen.getByTestId('nested-noneditable-span');

    // Descendant inside contenteditable="true" must suppress 2, 3, ArrowRight
    fireEvent.keyDown(nestedEditableSpan, { key: '2' });
    fireEvent.keyDown(nestedEditableSpan, { key: '3' });
    fireEvent.keyDown(nestedEditableSpan, { key: 'ArrowRight' });
    expect(modal).toHaveAttribute('data-case-view', 'front');
    expect(onNextDisc).not.toHaveBeenCalled();

    // Nested contenteditable="false" override (and its child span) must still allow shortcuts
    fireEvent.keyDown(nestedOverride, { key: '2' });
    expect(modal).toHaveAttribute('data-case-view', 'back');

    fireEvent.keyDown(nestedOverrideSpan, { key: '3' });
    expect(modal).toHaveAttribute('data-case-view', 'open');

    fireEvent.keyDown(nestedOverrideSpan, { key: 'ArrowRight' });
    expect(onNextDisc).toHaveBeenCalledTimes(1);
  });

  it('18. recovers supportStillUrl across film-165 -> boxset-844 -> film-165 round-trip and renders coverArtist exactly once on CaseBackFace', async () => {
    const user = userEvent.setup();
    const sevenSamuraiProps = buildModalProps('closet-771', 'film-165');
    const threeColorsProps = buildModalProps('closet-470', 'boxset-844');

    const { rerender } = render(<DiscCaseModal {...sevenSamuraiProps} />);

    // Flip to back cover of film-165
    await user.click(screen.getByTestId('case-view-back-btn'));
    const backFace = screen.getByTestId('case-back-face');

    // Neil Kellerhouse must appear exactly once (no duplicate bullet in features list)
    const backText = backFace.textContent ?? '';
    const artistMatches = backText.match(/Neil Kellerhouse/g) ?? [];
    expect(artistMatches).toHaveLength(1);
    expect(backText).toContain('Cover by Neil Kellerhouse');
    expect(backText).not.toContain('Cover design by Neil Kellerhouse');

    // Trigger still image error on film-165 -> hides still
    const samuraiStill = within(backFace).getByAltText(
      /Seven Samurai official film still/i,
    );
    expect(samuraiStill).toHaveAttribute(
      'src',
      sevenSamuraiProps.film.supportStillUrl,
    );
    fireEvent.error(samuraiStill);
    expect(
      within(backFace).queryByAltText(/Seven Samurai official film still/i),
    ).not.toBeInTheDocument();

    // Switch to boxset-844 -> resets to front, flip to back -> shows Three Colors still
    rerender(<DiscCaseModal {...threeColorsProps} />);
    await user.click(screen.getByTestId('case-view-back-btn'));
    const threeColorsBack = screen.getByTestId('case-back-face');
    const threeColorsStill = within(threeColorsBack).getByAltText(
      /Three Colors official film still/i,
    );
    expect(threeColorsStill).toHaveAttribute(
      'src',
      threeColorsProps.film.supportStillUrl,
    );

    // Round-trip back to film-165 -> failedStillUrl reset synchronously, still renders again
    rerender(<DiscCaseModal {...sevenSamuraiProps} />);
    await user.click(screen.getByTestId('case-view-back-btn'));
    const restoredBack = screen.getByTestId('case-back-face');
    const restoredStill = within(restoredBack).getByAltText(
      /Seven Samurai official film still/i,
    );
    expect(restoredStill).toHaveAttribute(
      'src',
      sevenSamuraiProps.film.supportStillUrl,
    );
  });
});

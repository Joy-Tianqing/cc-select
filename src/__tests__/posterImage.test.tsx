import '@testing-library/jest-dom/vitest';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { CriterionFilm } from '../types/criterion';
import { CriterionPosterImage } from '../components/common/CriterionPosterImage';
import { EditionSticker } from '../components/common/EditionSticker';
import { CATALOG } from '../data';
import { CriterionLogoC } from '../components/common/CriterionLogoC';

afterEach(() => {
  cleanup();
});

const FILM_A: CriterionFilm = {
  id: 'film-165',
  criterionId: 165,
  kind: 'film',
  spineNumber: 2,
  title: 'Seven Samurai',
  originalTitle: 'Shichinin no samurai',
  director: 'Akira Kurosawa',
  year: 1954,
  formats: [
    { format: '4K UHD + Blu-ray', discs: 3, srp: '$59.95' },
    { format: 'Blu-ray', discs: 2, srp: '$49.95' },
  ],
  primaryFormat: '4K UHD + Blu-ray',
  directorApproved: false,
  caseThickness: 'triple-17mm',
  posterUrl: 'https://images.criterion.com/films/a/cover_large.jpg',
  posterMediumUrl: 'https://images.criterion.com/films/a/cover_medium.jpg',
  posterSmallUrl: 'https://images.criterion.com/films/a/cover_small.jpg',
  posterFallbackS3Url:
    'https://s3.amazonaws.com/criterion-production/films/a/cover_large.jpg',
  officialUrl: 'https://www.criterion.com/films/165-seven-samurai',
  spineColor: '#1d1f23',
};

const FILM_B: CriterionFilm = {
  id: 'boxset-720',
  criterionId: 720,
  kind: 'eclipse',
  spineNumber: null,
  title: 'Eclipse Series 21: Oshima’s Outlaw Sixties',
  director: 'Collector’s Set',
  formats: [{ format: 'Box Set', discs: 3 }],
  primaryFormat: 'Box Set',
  directorApproved: true,
  caseThickness: 'box-22mm',
  posterUrl: 'https://images.criterion.com/product_images/b/cover_large.jpg',
  posterMediumUrl: 'https://images.criterion.com/product_images/b/cover_medium.jpg',
  posterSmallUrl: 'https://images.criterion.com/product_images/b/cover_small.jpg',
  posterFallbackS3Url:
    'https://s3.amazonaws.com/criterion-production/product_images/b/cover_large.jpg',
  officialUrl: 'https://www.criterion.com/boxsets/720-eclipse',
  spineColor: '#767676',
};

describe('CriterionPosterImage', () => {
  it('renders official <img> with referrerPolicy="no-referrer", correct size tier, and shimmer lifecycle', () => {
    const { container, rerender } = render(
      <CriterionPosterImage
        film={FILM_A}
        size="medium"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    const img = screen.getByTestId('case-poster-img') as HTMLImageElement;
    expect(img).toHaveAttribute('src', FILM_A.posterMediumUrl);
    expect(img).toHaveAttribute('referrerpolicy', 'no-referrer');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('draggable', 'false');
    expect(img).toHaveAttribute('data-poster-stage', 'primary');
    expect(container.querySelector('[data-poster-shimmer="true"]')).toBeInTheDocument();

    fireEvent.load(img);
    expect(
      container.querySelector('[data-poster-shimmer="true"]'),
    ).not.toBeInTheDocument();

    rerender(
      <CriterionPosterImage
        film={FILM_A}
        size="small"
        eager
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );
    const smallImg = screen.getByTestId('case-poster-img');
    expect(smallImg).toHaveAttribute('src', FILM_A.posterSmallUrl);
    expect(smallImg).toHaveAttribute('loading', 'eager');
  });

  it('cascades primary -> S3 fallback -> Swiss-Criterion typographic fallback with zero broken <img>', () => {
    render(
      <CriterionPosterImage
        film={FILM_A}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    const img = screen.getByTestId('case-poster-img');
    expect(img).toHaveAttribute('src', FILM_A.posterUrl);
    expect(img).toHaveAttribute('data-poster-stage', 'primary');

    // Step 1: primary fails -> switches to S3 mirror
    fireEvent.error(img);
    const s3Img = screen.getByTestId('case-poster-img');
    expect(s3Img).toHaveAttribute('src', FILM_A.posterFallbackS3Url);
    expect(s3Img).toHaveAttribute('data-poster-stage', 's3');

    // Step 2: S3 mirror fails -> removes <img> and renders Swiss-Criterion fallback
    fireEvent.error(s3Img);
    expect(screen.queryByTestId('case-poster-img')).not.toBeInTheDocument();

    const fallback = screen.getByTestId('case-poster-fallback');
    expect(fallback).toBeInTheDocument();
    expect(fallback).toHaveTextContent('Seven Samurai');
    expect(fallback).toHaveTextContent('Akira Kurosawa');
    expect(fallback).toHaveTextContent('#2');
  });

  it('skips S3 retry when fallback URL is identical to primary or empty', () => {
    const sameUrlFilm: CriterionFilm = {
      ...FILM_B,
      posterFallbackS3Url: FILM_B.posterUrl,
    };

    render(
      <CriterionPosterImage
        film={sameUrlFilm}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    fireEvent.error(screen.getByTestId('case-poster-img'));
    expect(screen.queryByTestId('case-poster-img')).not.toBeInTheDocument();

    const fallback = screen.getByTestId('case-poster-fallback');
    expect(fallback).toHaveTextContent('ECLIPSE');
    expect(fallback).toHaveTextContent(FILM_B.title);
  });

  it('resets error state immediately when film or size changes', () => {
    const { rerender } = render(
      <CriterionPosterImage
        film={FILM_A}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    // Push FILM_A all the way to typographic fallback
    fireEvent.error(screen.getByTestId('case-poster-img'));
    fireEvent.error(screen.getByTestId('case-poster-img'));
    expect(screen.getByTestId('case-poster-fallback')).toBeInTheDocument();

    // Switching to FILM_B immediately restores primary <img>
    rerender(
      <CriterionPosterImage
        film={FILM_B}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    expect(screen.queryByTestId('case-poster-fallback')).not.toBeInTheDocument();
    const nextImg = screen.getByTestId('case-poster-img');
    expect(nextImg).toHaveAttribute('src', FILM_B.posterUrl);
    expect(nextImg).toHaveAttribute('data-poster-stage', 'primary');
  });

  it('renders CRITERION badge for unnumbered single films, BOX SET for boxsets, and ECLIPSE for eclipse sets', () => {
    const unnumberedSingle = {
      ...CATALOG.filmsById['film-344'],
      spineNumber: null,
    };
    const unnumberedBoxset = {
      ...CATALOG.filmsById['boxset-334'],
      spineNumber: null,
    };
    const eclipseSet = CATALOG.filmsById['boxset-720'];

    expect(unnumberedSingle.kind).toBe('film');
    expect(unnumberedSingle.spineNumber).toBeNull();
    expect(unnumberedBoxset.kind).toBe('boxset');
    expect(unnumberedBoxset.spineNumber).toBeNull();
    expect(eclipseSet.kind).toBe('eclipse');
    expect(eclipseSet.spineNumber).toBeNull();

    const { rerender } = render(
      <CriterionPosterImage
        film={unnumberedSingle}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    fireEvent.error(screen.getByTestId('case-poster-img'));
    fireEvent.error(screen.getByTestId('case-poster-img'));
    const singleFallback = screen.getByTestId('case-poster-fallback');
    expect(within(singleFallback).getByText('CRITERION')).toBeInTheDocument();
    expect(within(singleFallback).queryByText('BOX SET')).not.toBeInTheDocument();
    expect(within(singleFallback).queryByText('ECLIPSE')).not.toBeInTheDocument();

    rerender(
      <CriterionPosterImage
        film={unnumberedBoxset}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    fireEvent.error(screen.getByTestId('case-poster-img'));
    fireEvent.error(screen.getByTestId('case-poster-img'));
    const boxsetFallback = screen.getByTestId('case-poster-fallback');
    expect(within(boxsetFallback).getByText('BOX SET')).toBeInTheDocument();
    expect(within(boxsetFallback).queryByText('CRITERION')).not.toBeInTheDocument();

    rerender(
      <CriterionPosterImage
        film={eclipseSet}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    fireEvent.error(screen.getByTestId('case-poster-img'));
    fireEvent.error(screen.getByTestId('case-poster-img'));
    const eclipseFallback = screen.getByTestId('case-poster-fallback');
    expect(within(eclipseFallback).getByText('ECLIPSE')).toBeInTheDocument();
    expect(within(eclipseFallback).queryByText('BOX SET')).not.toBeInTheDocument();
  });

  it('cleanly resets on rapid A (fallback) -> B (pending) -> A switches and large (fallback) -> medium (pending) -> large size toggles', () => {
    const { container, rerender } = render(
      <CriterionPosterImage
        film={FILM_A}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );

    // Push FILM_A to fallback
    fireEvent.error(screen.getByTestId('case-poster-img'));
    fireEvent.error(screen.getByTestId('case-poster-img'));
    expect(screen.getByTestId('case-poster-fallback')).toBeInTheDocument();

    // Switch to FILM_B while pending (no load/error fired)
    rerender(
      <CriterionPosterImage
        film={FILM_B}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );
    expect(screen.getByTestId('case-poster-img')).toHaveAttribute(
      'data-poster-stage',
      'primary',
    );
    expect(screen.getByTestId('case-poster-img')).toHaveAttribute(
      'src',
      FILM_B.posterUrl,
    );

    // Switch back to FILM_A while FILM_B is still pending — must NOT resurrect stale fallback
    rerender(
      <CriterionPosterImage
        film={FILM_A}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );
    expect(screen.queryByTestId('case-poster-fallback')).not.toBeInTheDocument();
    const returnedAImg = screen.getByTestId('case-poster-img');
    expect(returnedAImg).toHaveAttribute('data-poster-stage', 'primary');
    expect(returnedAImg).toHaveAttribute('src', FILM_A.posterUrl);
    expect(container.querySelector('[data-poster-shimmer="true"]')).toBeInTheDocument();

    // Push FILM_A (large) to fallback again
    fireEvent.error(returnedAImg);
    fireEvent.error(screen.getByTestId('case-poster-img'));
    expect(screen.getByTestId('case-poster-fallback')).toBeInTheDocument();

    // Toggle size large -> medium (pending) -> large
    rerender(
      <CriterionPosterImage
        film={FILM_A}
        size="medium"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );
    expect(screen.getByTestId('case-poster-img')).toHaveAttribute(
      'data-poster-stage',
      'primary',
    );
    expect(screen.getByTestId('case-poster-img')).toHaveAttribute(
      'src',
      FILM_A.posterMediumUrl,
    );

    rerender(
      <CriterionPosterImage
        film={FILM_A}
        size="large"
        imgTestId="case-poster-img"
        fallbackTestId="case-poster-fallback"
      />,
    );
    expect(screen.queryByTestId('case-poster-fallback')).not.toBeInTheDocument();
    const returnedLargeImg = screen.getByTestId('case-poster-img');
    expect(returnedLargeImg).toHaveAttribute('data-poster-stage', 'primary');
    expect(returnedLargeImg).toHaveAttribute('src', FILM_A.posterUrl);
    expect(container.querySelector('[data-poster-shimmer="true"]')).toBeInTheDocument();
  });
});

describe('EditionSticker', () => {
  it('renders 4K UHD sticker when film has 4K UHD + Blu-ray format', () => {
    render(<EditionSticker film={FILM_A} />);
    const sticker = screen.getByTestId('case-edition-sticker');
    expect(sticker).toHaveAttribute('data-sticker-variant', '4k-uhd');
    expect(sticker).toHaveTextContent('4K UHD');
  });

  it('renders Director-Approved blue sticker on non-4K directorApproved film', () => {
    render(<EditionSticker film={FILM_B} />);
    const sticker = screen.getByTestId('case-edition-sticker');
    expect(sticker).toHaveAttribute('data-sticker-variant', 'director-approved');
    expect(sticker).toHaveTextContent('DIRECTOR-');
    expect(sticker).toHaveTextContent('APPROVED');
  });

  it('returns null when neither 4K UHD nor directorApproved', () => {
    const standardFilm: CriterionFilm = {
      ...FILM_B,
      directorApproved: false,
    };
    const { container } = render(<EditionSticker film={standardFilm} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('CriterionLogoC', () => {
  it('renders decorative aria-hidden SVG by default and accessible img when title is provided', () => {
    const { container, rerender } = render(
      <CriterionLogoC size={32} className="custom-logo" />,
    );

    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
    expect(svg).toHaveClass('custom-logo');

    rerender(<CriterionLogoC title="Criterion Emblem" />);
    const labeledSvg = screen.getByRole('img', { name: 'Criterion Emblem' });
    expect(labeledSvg).not.toHaveAttribute('aria-hidden');
    expect(labeledSvg.querySelector('title')).toHaveTextContent('Criterion Emblem');
  });
});

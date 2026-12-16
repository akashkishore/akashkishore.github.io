import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route, useNavigate } from 'react-router-dom';
import App from './App';
import { ScrollToTop } from './components/ScrollToTop';

// Use the fixed sample posts, so editing real posts can't break these tests.
vi.mock('./content/writing/post-modules', () => import('./test/fixtures/writing/post-modules'));

function renderAt(hash) {
  window.location.hash = hash;
  return render(<App />);
}

afterEach(() => {
  cleanup();
  window.location.hash = '#/';
});

function mockScrollMetrics(container, positions) {
  Object.defineProperty(container, 'scrollTop', {
    configurable: true,
    writable: true,
    value: 0,
  });
  container.getBoundingClientRect = () => ({
    top: 0,
    left: 0,
    bottom: 900,
    right: 0,
    width: 0,
    height: 900,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
  container.scrollTo = ({ top }) => {
    container.scrollTop = top;
  };

  for (const [headingText, absoluteTop] of Object.entries(positions)) {
    const heading = screen.getByRole('heading', { name: headingText });
    heading.getBoundingClientRect = () => ({
      top: absoluteTop - container.scrollTop,
      left: 0,
      bottom: absoluteTop - container.scrollTop + 48,
      right: 0,
      width: 0,
      height: 48,
      x: 0,
      y: absoluteTop - container.scrollTop,
      toJSON: () => ({}),
    });
  }
}

function ScrollToTopHarness() {
  const navigate = useNavigate();

  return (
    <>
      <ScrollToTop />
      <button type="button" onClick={() => navigate('/page#first')}>Go to first hash</button>
      <button type="button" onClick={() => navigate('/page#second')}>Go to second hash</button>
      <button type="button" onClick={() => navigate('/next#second')}>Go to next page</button>
      <Routes>
        <Route path="/page" element={<div>Page</div>} />
        <Route path="/next" element={<div>Next</div>} />
      </Routes>
    </>
  );
}

test('routes #/writing to the writing index with featured posts first', () => {
  renderAt('#/writing');

  expect(screen.getByRole('heading', { name: 'Writing.' })).toBeInTheDocument();

  const featured = within(screen.getByTestId('featured-posts'));
  const featuredHeadings = featured.getAllByRole('heading', { level: 3 }).map((node) => node.textContent);
  expect(featuredHeadings).toEqual([
    'Single-Cell QC Is Mostly About Triage',
    'Attention Is Not Enough for a Useful Paper Explainer',
    'Dal for Weeknights, Not for Performance',
    'Choosing a Pan Without Overthinking It',
  ]);

  const feed = within(screen.getByTestId('writing-feed'));
  const feedHeadings = feed.getAllByRole('heading', { level: 3 }).map((node) => node.textContent);
  expect(feedHeadings).toEqual([
    'How I Take Notes for Technical Work',
    'Protein Language Models and What They Hide',
    'Fermented Rice Batter Notes',
    'Why Calibration Beats Confidence',
    'A Pittsburgh Walk Loop for Clearing a Stuck Afternoon',
  ]);

  expect(featured.getByRole('img', { name: 'Science graphic with linked panels' })).toBeInTheDocument();
  expect(feed.getByRole('img', { name: 'Abstract notebook graphic' })).toBeInTheDocument();
});

test('category filter updates the visible writing feed', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'Science' }));

  const featured = within(screen.getByTestId('featured-posts'));
  expect(featured.getByRole('heading', { name: 'Single-Cell QC Is Mostly About Triage' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).not.toBeInTheDocument();

  const feed = within(screen.getByTestId('writing-feed'));
  expect(feed.getByRole('heading', { name: 'Why Calibration Beats Confidence' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'How I Take Notes for Technical Work' })).not.toBeInTheDocument();
});

test('topic chips render as interactive controls and filter the writing feed', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'transformers · 1' }));

  await waitFor(() => {
    const featured = within(screen.getByTestId('featured-posts'));
    expect(featured.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
  });

  expect(screen.queryByRole('heading', { name: 'Single-Cell QC Is Mostly About Triage' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'How I Take Notes for Technical Work' })).not.toBeInTheDocument();
});

test('multiple topic filters use AND matching', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'reading-notes · 1' }));
  await userEvent.click(screen.getByRole('button', { name: 'methods · 1' }));

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
  });

  expect(screen.queryByRole('heading', { name: 'Protein Language Models and What They Hide' })).not.toBeInTheDocument();
});

test('search combines with category and topic filters', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'Papers' }));
  await userEvent.click(screen.getByRole('button', { name: 'transformers · 1' }));
  await userEvent.type(screen.getByRole('searchbox', { name: 'Search' }), 'verbs');

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
  });

  expect(screen.queryByRole('heading', { name: 'Protein Language Models and What They Hide' })).not.toBeInTheDocument();
});

test('search is case-insensitive and matches article body text', async () => {
  renderAt('#/writing');

  // "seductive" appears only in a body paragraph of the calibration post,
  // not in any title, excerpt, tag or heading.
  await userEvent.type(screen.getByRole('searchbox', { name: 'Search' }), 'SEDUCTIVE');

  await waitFor(() => {
    const feed = within(screen.getByTestId('writing-feed'));
    expect(feed.getByRole('heading', { name: 'Why Calibration Beats Confidence' })).toBeInTheDocument();
    expect(feed.queryByRole('heading', { name: 'How I Take Notes for Technical Work' })).not.toBeInTheDocument();
  });
  expect(screen.queryByTestId('featured-posts')).not.toBeInTheDocument();
});

test('topic list updates when category changes', async () => {
  renderAt('#/writing');

  expect(screen.getByRole('button', { name: 'lentils · 1' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Papers' }));

  await waitFor(() => {
    expect(screen.queryAllByRole('button', { name: 'lentils · 1' })).toHaveLength(0);
  });

  expect(screen.getByRole('button', { name: 'proteins · 1' })).toBeInTheDocument();
});

test('topic list updates when search narrows results and selected topics remain visible', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'transformers · 1' }));
  await userEvent.type(screen.getByRole('searchbox', { name: 'Search' }), 'protein');

  await waitFor(() => {
    expect(screen.getByRole('button', { name: 'transformers · 0' })).toBeInTheDocument();
  });

  expect(screen.queryByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).not.toBeInTheDocument();
});

test('url params restore category, topics, and search state on initial load', async () => {
  renderAt('#/writing?category=Papers&topic=transformers&q=verbs');

  await waitFor(() => {
    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('verbs');
  });

  expect(screen.getByRole('button', { name: 'Papers' })).toHaveClass('font-semibold');
  expect(screen.getByRole('button', { name: 'transformers · 1' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
});

test('clear all resets category, topics, and search', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'Papers' }));
  await userEvent.click(screen.getByRole('button', { name: 'transformers · 1' }));
  await userEvent.type(screen.getByRole('searchbox', { name: 'Search' }), 'verbs');

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
  });

  await userEvent.click(screen.getByRole('button', { name: 'Clear all' }));

  await waitFor(() => {
    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('');
  });

  const feed = within(screen.getByTestId('writing-feed'));
  expect(feed.getByRole('heading', { name: 'How I Take Notes for Technical Work' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'transformers · 1' })).toHaveAttribute('aria-pressed', 'false');
});

test('empty state appears when combined filters yield no matches', async () => {
  renderAt('#/writing');

  await userEvent.click(screen.getByRole('button', { name: 'Cooking' }));
  await userEvent.click(screen.getByRole('button', { name: 'lentils · 1' }));
  await userEvent.type(screen.getByRole('searchbox', { name: 'Search' }), 'mitochondrial');

  await waitFor(() => {
    expect(screen.getByText('No posts match the current filters.')).toBeInTheDocument();
  });
});

test('routes #/writing/:slug to an article with metadata, toc, equation, and syntax highlighting', () => {
  const { container } = renderAt('#/writing/attention-is-not-enough');

  expect(screen.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
  expect(screen.getAllByText('Attention Is All You Need').length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: 'Open paper' })).toHaveAttribute('href', 'https://arxiv.org/abs/1706.03762');
  // The hero image is in the page once; on phones the left sidebar moves above the article.
  expect(screen.getByRole('img', { name: 'Abstract paper-inspired hero graphic' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: "Start with the paper's verbs" })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Translate architecture into constraints' })).toBeInTheDocument();
  expect(screen.getByText(/\\mathrm{Attention}/)).toBeInTheDocument();

  cleanup();

  const result = renderAt('#/writing/single-cell-qc-is-mostly-about-triage');
  expect(result.container.querySelector('[data-line], pre code')).not.toBeNull();
  expect(result.container.querySelector('code[data-line-numbers]')).not.toBeNull();
  expect(screen.getAllByText('Single-Cell QC Is Mostly About Triage').length).toBeGreaterThan(0);
  void container;
});

test('writing article toc clicks scroll the article region without moving the right rail', async () => {
  renderAt('#/writing/attention-is-not-enough');

  const articleScrollRegion = document.getElementById('scroll-center');
  expect(articleScrollRegion).not.toBeNull();

  const scrollRegions = document.querySelectorAll('[data-scroll-region]');
  const rightRailScrollRegion = scrollRegions[2];
  expect(rightRailScrollRegion).toBeTruthy();

  Object.defineProperty(rightRailScrollRegion, 'scrollTop', {
    configurable: true,
    writable: true,
    value: 180,
  });
  rightRailScrollRegion.scrollTo = ({ top }) => {
    rightRailScrollRegion.scrollTop = top;
  };

  mockScrollMetrics(articleScrollRegion, {
    "Start with the paper's verbs": 160,
    'Translate architecture into constraints': 520,
    'A small equation helps': 760,
    'Explain the result as an experiment design choice': 1080,
    'The output should help the next action': 1420,
  });

  await userEvent.click(screen.getByRole('button', { name: 'Explain the result as an experiment design choice' }));

  expect(articleScrollRegion.scrollTop).toBe(984);
  expect(rightRailScrollRegion.scrollTop).toBe(180);
  expect(screen.getByRole('button', { name: 'Explain the result as an experiment design choice' })).toHaveAttribute('aria-current', 'location');
});

test('writing article toc keeps the clicked heading active during intermediate smooth-scroll events', async () => {
  renderAt('#/writing/attention-is-not-enough');

  const articleScrollRegion = document.getElementById('scroll-center');
  expect(articleScrollRegion).not.toBeNull();

  mockScrollMetrics(articleScrollRegion, {
    "Start with the paper's verbs": 160,
    'Translate architecture into constraints': 520,
    'A small equation helps': 760,
    'Explain the result as an experiment design choice': 1080,
    'The output should help the next action': 1420,
  });

  articleScrollRegion.scrollTo = ({ top }) => {
    articleScrollRegion.dataset.targetTop = String(top);
  };

  await userEvent.click(screen.getByRole('button', { name: 'Explain the result as an experiment design choice' }));

  act(() => {
    articleScrollRegion.dispatchEvent(new Event('scroll'));
  });

  expect(screen.getByRole('button', { name: 'Explain the result as an experiment design choice' })).toHaveAttribute('aria-current', 'location');
  expect(screen.getByRole('button', { name: "Start with the paper's verbs" })).not.toHaveAttribute('aria-current');
});

test('writing article toc active state follows the last heading crossing the activation line', async () => {
  renderAt('#/writing/attention-is-not-enough');

  const articleScrollRegion = document.getElementById('scroll-center');
  expect(articleScrollRegion).not.toBeNull();

  mockScrollMetrics(articleScrollRegion, {
    "Start with the paper's verbs": 160,
    'Translate architecture into constraints': 520,
    'A small equation helps': 760,
    'Explain the result as an experiment design choice': 1080,
    'The output should help the next action': 1420,
  });

  act(() => {
    articleScrollRegion.dispatchEvent(new Event('scroll'));
  });

  await waitFor(() => {
    expect(screen.getByRole('button', { name: "Start with the paper's verbs" })).toHaveAttribute('aria-current', 'location');
  });

  act(() => {
    articleScrollRegion.scrollTop = 680;
    articleScrollRegion.dispatchEvent(new Event('scroll'));
  });

  await waitFor(() => {
    expect(screen.getByRole('button', { name: 'A small equation helps' })).toHaveAttribute('aria-current', 'location');
  });

  expect(screen.getByRole('button', { name: 'Translate architecture into constraints' })).not.toHaveAttribute('aria-current');
});

test('ScrollToTop ignores hash-only navigation but resets on pathname changes', async () => {
  const windowScrollTo = vi.spyOn(window, 'scrollTo');

  render(
    <MemoryRouter initialEntries={['/page#start']}>
      <div data-scroll-region />
      <ScrollToTopHarness />
    </MemoryRouter>,
  );

  const scrollRegion = document.querySelector('[data-scroll-region]');
  Object.defineProperty(scrollRegion, 'scrollTop', {
    configurable: true,
    writable: true,
    value: 240,
  });
  scrollRegion.scrollTo = ({ top }) => {
    scrollRegion.scrollTop = top;
  };

  windowScrollTo.mockClear();
  scrollRegion.scrollTop = 240;

  await userEvent.click(screen.getByRole('button', { name: 'Go to second hash' }));

  expect(windowScrollTo).not.toHaveBeenCalled();
  expect(scrollRegion.scrollTop).toBe(240);

  await userEvent.click(screen.getByRole('button', { name: 'Go to next page' }));

  await waitFor(() => {
    expect(windowScrollTo).toHaveBeenCalled();
  });
  expect(scrollRegion.scrollTop).toBe(0);

  windowScrollTo.mockRestore();
});

test('ScrollToTop scrolls to the section named in the address, again on each new link', async () => {
  function Harness() {
    const navigate = useNavigate();
    return (
      <>
        <ScrollToTop />
        <button type="button" onClick={() => navigate('/page#target')}>Go to target</button>
        <Routes>
          <Route path="/page" element={<section id="target">Target</section>} />
        </Routes>
      </>
    );
  }
  render(
    <MemoryRouter initialEntries={['/page']}>
      <Harness />
    </MemoryRouter>,
  );
  const scrollIntoView = vi.spyOn(screen.getByText('Target'), 'scrollIntoView');

  await userEvent.click(screen.getByRole('button', { name: 'Go to target' }));
  expect(scrollIntoView).toHaveBeenCalledTimes(1);

  await userEvent.click(screen.getByRole('button', { name: 'Go to target' }));
  expect(scrollIntoView).toHaveBeenCalledTimes(2);
});

test('Contact in the top bar goes to the contact section on the homepage', async () => {
  const scrollIntoView = vi.spyOn(window.HTMLElement.prototype, 'scrollIntoView');
  renderAt('#/info');

  await userEvent.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Contact' }));

  expect(window.location.hash).toBe('#/#contact');
  const contactSection = screen.getByRole('heading', { level: 2, name: 'Get in touch' }).closest('section');
  expect(scrollIntoView.mock.contexts.at(-1)).toBe(contactSection);
  scrollIntoView.mockRestore();
  const banner = within(screen.getByRole('banner'));
  expect(banner.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'page');
  expect(banner.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
});

test('unknown addresses show a page-not-found page', () => {
  renderAt('#/no-such-page');

  expect(screen.getByRole('heading', { level: 1, name: 'Page not found.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Go to the homepage' })).toHaveAttribute('href', '#/');
  expect(document.title).toBe('Page not found | Akash');
  // The greeting is still there, but isn't a second page heading.
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
});

test('Escape closes the phone menu and returns focus to the menu button', async () => {
  renderAt('#/');
  const menuButton = screen.getByRole('button', { name: 'Menu' });

  await userEvent.click(menuButton);
  expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  screen.getAllByRole('link', { name: 'Writing' }).at(-1).focus();

  await userEvent.keyboard('{Escape}');

  expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  expect(menuButton).toHaveFocus();
});

test('the phone filters panel holds focus, stops the page scrolling, and gives focus back', async () => {
  renderAt('#/writing');
  const filtersButton = screen.getByRole('button', { name: 'Filters' });
  const page = filtersButton.closest('body > *');

  await userEvent.click(filtersButton);

  const dialog = screen.getByRole('dialog', { name: 'Filters' });
  expect(dialog).toHaveFocus();
  expect(page.inert).toBe(true);
  expect(document.body.style.overflow).toBe('hidden');

  await userEvent.keyboard('{Escape}');

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(page.inert).toBe(false);
  expect(document.body.style.overflow).toBe('');
  expect(filtersButton).toHaveFocus();
});

test('homepage shows the two most recent writing previews', () => {
  renderAt('#/');

  expect(screen.getByRole('heading', { name: 'Recent writing' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Single-Cell QC Is Mostly About Triage' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Attention Is Not Enough for a Useful Paper Explainer' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Dal for Weeknights, Not for Performance' })).not.toBeInTheDocument();
});

test('missing writing slug shows a not-found state', () => {
  renderAt('#/writing/does-not-exist');

  expect(screen.getByRole('heading', { name: 'Post not found.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to writing' })).toBeInTheDocument();
});

test('homepage shows the greeting, portrait and social links once', () => {
  renderAt('#/');

  expect(screen.getByRole('heading', { level: 1, name: /I'm Akash/ })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Akash Kishore, smiling/ })).toBeInTheDocument();
  // On phones only the icons show, but the link still has its name.
  expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/akashkishore');
});

test('info page shows its header and skills once', () => {
  renderAt('#/info');

  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();
});

test('writing index shows one clear button and one post count', () => {
  renderAt('#/writing');

  expect(screen.getByRole('button', { name: 'Clear all' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Clear all filters' })).not.toBeInTheDocument();
  expect(screen.getByText('9 visible')).toBeInTheDocument();
});

test('search box keeps a trailing space when the results update', async () => {
  renderAt('#/writing');
  const search = screen.getByRole('searchbox', { name: 'Search' });

  await userEvent.type(search, 'protein ');
  await waitFor(() => {
    expect(window.location.hash).toBe('#/writing?q=protein');
  });
  await userEvent.keyboard('language');

  expect(search).toHaveValue('protein language');
});

test('following a link to the writing page clears the search box and filters', async () => {
  renderAt('#/writing?category=Papers&q=verbs');
  expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('verbs');

  await userEvent.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Writing' }));

  await waitFor(() => {
    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('');
  });
  expect(screen.getByRole('button', { name: 'All posts' })).toHaveClass('font-semibold');

  // The old search text must not be written back into the address once the box settles.
  await act(() => new Promise((resolve) => setTimeout(resolve, 400)));
  expect(window.location.hash).toBe('#/writing');
});

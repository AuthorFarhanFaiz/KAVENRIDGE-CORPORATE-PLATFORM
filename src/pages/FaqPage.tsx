import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  RotateCcw,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {OFFICIAL_CORPORATE} from '../data/kavenridgeData';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqCategoryId,
  FaqItem,
  filterFaqItems,
  getFaqCategoryMeta,
  getFaqItemById,
  getRelatedFaqItems,
} from '../data/faqData';
import {SeoHead} from '../components/SeoHead';

const CATEGORY_COUNTS: Record<FaqCategoryId, number> = FAQ_CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = FAQ_ITEMS.filter((item) => item.category === cat.id).length;
    return acc;
  },
  {} as Record<FaqCategoryId, number>
);

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below when Clipboard API is restricted
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const FaqPage: React.FC = () => {
  const {navigate} = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<FaqCategoryId | 'all'>('all');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(['gen-1']));
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>('');
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  const feedbackTimerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
  };

  // Handle initial deep links: /faq?q=gen-3 or /faq?category=renewable-solar
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qId = params.get('q');
    const catId = params.get('category') as FaqCategoryId | null;

    if (catId && FAQ_CATEGORIES.some((c) => c.id === catId)) {
      setSelectedCategory(catId);
    }

    if (qId) {
      const target = getFaqItemById(qId);
      if (target) {
        if (!catId || catId === target.category) {
          setSelectedCategory(catId || 'all');
        }
        setExpandedIds((prev) => {
          const next = new Set(prev);
          next.add(target.id);
          return next;
        });
        setPendingScrollId(target.id);
      }
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const filteredItems = useMemo(
    () => filterFaqItems(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  // Scroll smoothly to any requested FAQ anchor after render updates
  useEffect(() => {
    if (!pendingScrollId) return;
    const el = document.getElementById(`faq-${pendingScrollId}`);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'center'});
      const trigger = document.getElementById(`faq-trigger-${pendingScrollId}`);
      if (trigger instanceof HTMLButtonElement) {
        trigger.focus({preventScroll: true});
      }
      setPendingScrollId(null);
    }
  }, [pendingScrollId, filteredItems]);

  const groupedSections = useMemo(() => {
    const groups: Array<{
      category: (typeof FAQ_CATEGORIES)[number];
      items: FaqItem[];
    }> = [];

    for (const cat of FAQ_CATEGORIES) {
      const catItems = filteredItems.filter((item) => item.category === cat.id);
      if (catItems.length > 0) {
        groups.push({category: cat, items: catItems});
      }
    }
    return groups;
  }, [filteredItems]);

  const faqStructuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: 'Frequently Asked Questions — KAVENRIDGE GROUP OF INDUSTRIES',
      description:
        'Official FAQ covering KAVENRIDGE corporate identity, five engineering divisions, leadership, capabilities, partnerships, OEM collaboration, careers, enquiries, and website policies.',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }),
    []
  );

  const toggleItem = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleExpandAll = useCallback(() => {
    const next = new Set(expandedIds);
    for (const item of filteredItems) {
      next.add(item.id);
    }
    setExpandedIds(next);
    setAnnouncement(`Expanded all ${filteredItems.length} visible questions.`);
  }, [expandedIds, filteredItems]);

  const handleCollapseAll = useCallback(() => {
    if (filteredItems.length === FAQ_ITEMS.length) {
      setExpandedIds(new Set());
    } else {
      const visibleIds = new Set(filteredItems.map((i) => i.id));
      setExpandedIds((prev) => {
        const next = new Set<string>();
        prev.forEach((id) => {
          if (!visibleIds.has(id)) next.add(id);
        });
        return next;
      });
    }
    setAnnouncement(`Collapsed ${filteredItems.length} visible questions.`);
  }, [filteredItems]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setAnnouncement('Cleared search query and category filter. Showing all 108 questions.');
  }, []);

  const handleCopyAnswer = useCallback(async (item: FaqItem) => {
    const payload = `${item.question}\n\n${item.answer}\n\n— ${OFFICIAL_CORPORATE.companyName}`;
    const ok = await copyTextSafely(payload);
    clearTimer();
    if (ok) {
      setCopiedId(item.id);
      setSharedId(null);
      setAnnouncement(`Copied answer for "${item.question}".`);
      feedbackTimerRef.current = window.setTimeout(() => setCopiedId(null), 2200);
    }
  }, []);

  const handleShareItem = useCallback(async (item: FaqItem) => {
    const shareUrl = `${window.location.origin}/faq?q=${encodeURIComponent(item.id)}`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${item.question} — ${OFFICIAL_CORPORATE.shortName} FAQ`,
          text: item.answer,
          url: shareUrl,
        });
        setAnnouncement(`Shared link for "${item.question}".`);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    const ok = await copyTextSafely(shareUrl);
    clearTimer();
    if (ok) {
      setSharedId(item.id);
      setCopiedId(null);
      setAnnouncement(`Copied direct share link for "${item.question}".`);
      feedbackTimerRef.current = window.setTimeout(() => setSharedId(null), 2200);
    }
  }, []);

  const handleSelectRelated = useCallback(
    (relatedId: string) => {
      const target = getFaqItemById(relatedId);
      if (!target) return;

      const isVisibleCurrently = filteredItems.some((item) => item.id === relatedId);
      if (!isVisibleCurrently) {
        setSearchQuery('');
        if (selectedCategory !== 'all' && selectedCategory !== target.category) {
          setSelectedCategory('all');
        }
      }

      setExpandedIds((prev) => {
        const next = new Set(prev);
        next.add(relatedId);
        return next;
      });
      if (typeof window !== 'undefined') {
        window.history.replaceState({}, '', `/faq?q=${encodeURIComponent(relatedId)}`);
      }
      setPendingScrollId(relatedId);
      setAnnouncement(`Navigated to related question: ${target.question}`);
    },
    [filteredItems, selectedCategory]
  );

  const visibleExpandedCount = useMemo(
    () => filteredItems.filter((item) => expandedIds.has(item.id)).length,
    [filteredItems, expandedIds]
  );

  const activeCategoryMeta =
    selectedCategory === 'all' ? undefined : getFaqCategoryMeta(selectedCategory);

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedCategory !== 'all';

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions"
        description="Explore 108 verified answers across 18 categories covering KAVENRIDGE GROUP OF INDUSTRIES, electrical engineering, solar energy, industrial automation, partnerships, OEM collaboration, and website support."
        path="/faq"
        structuredData={faqStructuredData}
      />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Hero Section */}
      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Corporate Knowledge Base
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-4xl leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-3xl leading-relaxed">
            Clear answers on {OFFICIAL_CORPORATE.companyName}, our five engineering and energy
            divisions, governance disclosures, partnership tracks, OEM alignment, and enquiry
            channels.
          </p>
          <p className="font-mono-tech text-xs sm:text-sm text-[#8995A3] pt-1">
            {FAQ_ITEMS.length} Verified Questions · {FAQ_CATEGORIES.length} Structured Categories ·
            Transparent Stage Disclosures
          </p>
        </div>
      </section>

      {/* Search & Filter Control Band */}
      <section
        aria-label="FAQ Search and Display Controls"
        className="bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 py-6 lg:py-8"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <label htmlFor="faq-search" className="sr-only">
                Search questions and answers
              </label>
              <Search
                className="w-4 h-4 text-[#525F6E] dark:text-[#8995A3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across 108 questions, answers, divisions, or topics (e.g., solar, switchgear, OEM, careers)..."
                className="w-full h-12 pl-11 pr-11 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white placeholder:text-[#525F6E] dark:placeholder:text-[#8995A3] focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3] kr-transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Bulk Expand / Collapse + Reset Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleExpandAll}
                disabled={filteredItems.length === 0 || visibleExpandedCount === filteredItems.length}
                className="h-12 px-4 text-xs font-semibold uppercase tracking-[0.12em] bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white hover:bg-[#0B1B2B] hover:text-white dark:hover:bg-white dark:hover:text-[#071321] disabled:opacity-40 disabled:pointer-events-none kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={handleCollapseAll}
                disabled={filteredItems.length === 0 || visibleExpandedCount === 0}
                className="h-12 px-4 text-xs font-semibold uppercase tracking-[0.12em] bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white hover:bg-[#0B1B2B] hover:text-white dark:hover:bg-white dark:hover:text-[#071321] disabled:opacity-40 disabled:pointer-events-none kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
              >
                Collapse All
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="h-12 px-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] bg-[#0B1B2B] text-white dark:bg-white dark:text-[#071321] hover:opacity-90 kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Result Telemetry Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525F6E] dark:text-[#8995A3]">
            <p className="font-mono-tech">
              Showing {filteredItems.length} of {FAQ_ITEMS.length} questions
              {activeCategoryMeta
                ? ` · Category ${activeCategoryMeta.index}: ${activeCategoryMeta.title}`
                : ' · All 18 Categories'}
            </p>
            <p className="font-mono-tech">
              {visibleExpandedCount} expanded
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Layout: 18 Category Index + FAQ Accordion Stream */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#071321]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Category Filter Directory */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 pb-3">
              <h2 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1B2B] dark:text-white">
                Filter by Category (18)
              </h2>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-medium text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white underline"
                >
                  Show all
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="FAQ Categories"
              className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto lg:pr-1"
            >
              <button
                type="button"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`shrink-0 lg:w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs font-medium border kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3] ${
                  selectedCategory === 'all'
                    ? 'bg-[#0B1B2B] text-white border-[#0B1B2B] dark:bg-white dark:text-[#071321] dark:border-white'
                    : 'bg-[#F4F6F8] dark:bg-[#0B1B2B] text-[#1C2632] dark:text-[#C4CBD3] border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:border-[#0B1B2B] dark:hover:border-[#C4CBD3]/45'
                }`}
              >
                <span className="truncate">All Categories</span>
                <span className="font-mono-tech text-[11px] opacity-80 shrink-0">
                  {FAQ_ITEMS.length}
                </span>
              </button>

              {FAQ_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`shrink-0 lg:w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs font-medium border kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3] ${
                      active
                        ? 'bg-[#0B1B2B] text-white border-[#0B1B2B] dark:bg-white dark:text-[#071321] dark:border-white'
                        : 'bg-white dark:bg-[#071321] text-[#1C2632] dark:text-[#C4CBD3] border-[#DCE2E8] dark:border-[#C4CBD3]/15 hover:bg-[#F4F6F8] dark:hover:bg-[#0B1B2B]'
                    }`}
                  >
                    <span className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono-tech text-[11px] opacity-70 shrink-0">
                        {category.index}
                      </span>
                      <span className="truncate">{category.title}</span>
                    </span>
                    <span className="font-mono-tech text-[11px] opacity-75 shrink-0">
                      {CATEGORY_COUNTS[category.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Q&A Accordion Feed */}
          <div className="lg:col-span-8 space-y-10">
            {filteredItems.length === 0 ? (
              <div
                role="status"
                className="p-8 sm:p-10 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 space-y-5"
              >
                <div className="space-y-2">
                  <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                    0 Matching Questions
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                    No FAQ entries matched your current search
                  </h2>
                  <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                    {searchQuery.trim()
                      ? `No questions or answers contained "${searchQuery.trim()}"${
                          activeCategoryMeta ? ` inside ${activeCategoryMeta.title}` : ''
                        }. Try broader keywords, reset filters, or contact KAVENRIDGE directly.`
                      : 'No questions matched the selected filter.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#0B1B2B] text-white dark:bg-white dark:text-[#071321] hover:opacity-90 kr-transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear Search &amp; Reset Filters</span>
                  </button>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(
                        searchQuery.trim()
                          ? `/contact?subject=${encodeURIComponent(searchQuery.trim())}`
                          : '/contact'
                      );
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-white dark:hover:bg-[#1C2632] kr-transition"
                  >
                    <span>Ask via Contact Form</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              groupedSections.map(({category, items}) => (
                <section
                  key={category.id}
                  aria-labelledby={`cat-heading-${category.id}`}
                  className="space-y-4"
                >
                  <div className="border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15 pb-3 space-y-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2
                        id={`cat-heading-${category.id}`}
                        className="font-display text-lg sm:text-xl font-semibold text-[#0B1B2B] dark:text-white flex items-baseline gap-2.5"
                      >
                        <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
                          {category.index}
                        </span>
                        <span>{category.title}</span>
                      </h2>
                      <span className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3] shrink-0">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#525F6E] dark:text-[#8995A3]">
                      {category.description}
                    </p>
                  </div>

                  <div className="divide-y divide-[#DCE2E8] dark:divide-[#C4CBD3]/15 border border-[#DCE2E8] dark:border-[#C4CBD3]/15">
                    {items.map((item) => {
                      const isExpanded = expandedIds.has(item.id);
                      const relatedItems = isExpanded ? getRelatedFaqItems(item) : [];
                      const isCopied = copiedId === item.id;
                      const isShared = sharedId === item.id;

                      return (
                        <article
                          key={item.id}
                          id={`faq-${item.id}`}
                          className={`kr-transition ${
                            isExpanded
                              ? 'bg-[#F4F6F8]/70 dark:bg-[#0B1B2B]/80'
                              : 'bg-white dark:bg-[#071321]'
                          }`}
                        >
                          <h3>
                            <button
                              id={`faq-trigger-${item.id}`}
                              type="button"
                              aria-expanded={isExpanded}
                              aria-controls={`faq-panel-${item.id}`}
                              onClick={() => toggleItem(item.id)}
                              className="w-full px-5 sm:px-6 py-4.5 flex items-start justify-between gap-4 text-left hover:bg-[#F4F6F8] dark:hover:bg-[#0B1B2B] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                            >
                              <div className="space-y-1 min-w-0">
                                <span className="font-mono-tech text-[11px] uppercase text-[#525F6E] dark:text-[#8995A3] block">
                                  {category.index} · {item.id.toUpperCase()}
                                </span>
                                <span className="block font-display text-sm sm:text-base font-semibold text-[#0B1B2B] dark:text-white leading-snug">
                                  {item.question}
                                </span>
                              </div>
                              <ChevronDown
                                className={`w-4 h-4 mt-1 shrink-0 text-[#525F6E] dark:text-[#8995A3] kr-transition ${
                                  isExpanded ? 'rotate-180 text-[#0B1B2B] dark:text-white' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </h3>

                          {isExpanded && (
                            <div
                              id={`faq-panel-${item.id}`}
                              role="region"
                              aria-labelledby={`faq-trigger-${item.id}`}
                              className="px-5 sm:px-6 pb-6 pt-1 space-y-5"
                            >
                              <p className="text-sm sm:text-[15px] leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                                {item.answer}
                              </p>

                              {/* Utility Actions: Copy Answer, Share Q&A, Enquiry Link */}
                              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#DCE2E8]/80 dark:border-[#C4CBD3]/10">
                                <button
                                  type="button"
                                  onClick={() => void handleCopyAnswer(item)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#1C2632] dark:text-[#C4CBD3] hover:border-[#0B1B2B] dark:hover:border-[#C4CBD3]/50 hover:text-[#0B1B2B] dark:hover:text-white kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Answer Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Copy Answer</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => void handleShareItem(item)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#1C2632] dark:text-[#C4CBD3] hover:border-[#0B1B2B] dark:hover:border-[#C4CBD3]/50 hover:text-[#0B1B2B] dark:hover:text-white kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                                >
                                  {isShared ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Link Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Share Q&amp;A</span>
                                    </>
                                  )}
                                </button>

                                <a
                                  href={`/contact?subject=${encodeURIComponent(item.question)}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigate(`/contact?subject=${encodeURIComponent(item.question)}`);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white underline ml-auto"
                                >
                                  <span>Enquire about this topic</span>
                                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              </div>

                              {/* Clickable Related Questions */}
                              {relatedItems.length > 0 && (
                                <div className="pt-3 border-t border-[#DCE2E8]/80 dark:border-[#C4CBD3]/10 space-y-2">
                                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#525F6E] dark:text-[#8995A3]">
                                    Related Questions
                                  </p>
                                  <div className="grid grid-cols-1 gap-1.5">
                                    {relatedItems.map((rel) => {
                                      const relCat = getFaqCategoryMeta(rel.category);
                                      return (
                                        <button
                                          key={rel.id}
                                          type="button"
                                          onClick={() => handleSelectRelated(rel.id)}
                                          className="w-full px-3.5 py-2 text-left text-xs bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 text-[#1C2632] dark:text-[#C4CBD3] hover:border-[#0B1B2B] dark:hover:border-[#C4CBD3]/45 hover:text-[#0B1B2B] dark:hover:text-white flex items-center justify-between gap-3 kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                                        >
                                          <span className="truncate">
                                            {relCat ? `${relCat.index} · ` : ''}
                                            {rel.question}
                                          </span>
                                          <ArrowRight
                                            className="w-3.5 h-3.5 shrink-0 opacity-70"
                                            aria-hidden="true"
                                          />
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Corporate Contact CTA Band */}
      <section className="py-16 lg:py-20 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#525F6E] dark:text-[#8995A3]">
              Direct Corporate Desk
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Need Project-Specific Clarification or Formal Correspondence?
            </h2>
            <p className="text-sm sm:text-base text-[#525F6E] dark:text-[#8995A3] max-w-2xl leading-relaxed">
              Submit structured engineering, partnership, OEM, or investment enquiries through our
              Contact page or write directly to {OFFICIAL_CORPORATE.email}.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
            >
              <span>Open Contact Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${OFFICIAL_CORPORATE.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white bg-white dark:bg-[#071321] hover:bg-[#0B1B2B] hover:text-white dark:hover:bg-[#1C2632] kr-transition"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{OFFICIAL_CORPORATE.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

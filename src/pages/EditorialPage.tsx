import React, {useEffect, useState} from 'react';
import {AlertCircle, Lock, LogOut, Plus, Trash2} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {
  BUSINESS_SECTORS,
  INSIGHT_CATEGORIES,
  InsightCategory,
} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

interface EnquiryRecord {
  referenceId: string;
  fullName: string;
  company: string;
  email: string;
  country: string;
  category: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export const EditorialPage: React.FC = () => {
  const {insights, refreshInsights} = useApp();
  const [token, setToken] = useState<string | null>(null);
  const [needsBootstrap, setNeedsBootstrap] = useState<boolean>(false);
  const [statusLoading, setStatusLoading] = useState<boolean>(true);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);

  // New Insight form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<InsightCategory>(INSIGHT_CATEGORIES[0]);
  const [author, setAuthor] = useState('KAVENRIDGE Technical Research');
  const [excerpt, setExcerpt] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [image, setImage] = useState(BUSINESS_SECTORS[0].image);
  const [cmsFeedback, setCmsFeedback] = useState<string | null>(null);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await fetch('/api/admin/status');
        if (res.ok) {
          const data = (await res.json()) as {needsBootstrap?: boolean};
          setNeedsBootstrap(Boolean(data.needsBootstrap));
        }
      } catch {
        // Ignore
      } finally {
        setStatusLoading(false);
      }
    };
    void checkStatus();
  }, []);

  const fetchEnquiries = async (bearer: string) => {
    try {
      const res = await fetch('/api/admin/enquiries', {
        headers: {Authorization: `Bearer ${bearer}`},
      });
      if (res.ok) {
        const data = (await res.json()) as {enquiries?: EnquiryRecord[]};
        if (Array.isArray(data.enquiries)) {
          setEnquiries(data.enquiries);
        }
      }
    } catch {
      // Ignore
    }
  };

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcode.length < 10) {
      setAuthError('Passcode must be at least 10 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({passcode}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Unable to initialize editorial credentials.');
        return;
      }
      setToken(data.token);
      setNeedsBootstrap(false);
      setPasscode('');
      setConfirmPasscode('');
      void fetchEnquiries(data.token);
    } catch {
      setAuthError('Connection error during credential initialization.');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({passcode}),
      });
      const data = (await res.json()) as {token?: string; error?: string};
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setPasscode('');
      void fetchEnquiries(data.token);
    } catch {
      setAuthError('Connection error while signing in.');
    }
  };

  const handleCreateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setCmsFeedback(null);
    const paragraphs = bodyText
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);
    if (title.trim().length < 6 || excerpt.trim().length < 20 || paragraphs.length === 0) {
      setCmsFeedback('Please provide a valid title, excerpt, and article body.');
      return;
    }
    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          title,
          category,
          author,
          excerpt,
          image,
          body: paragraphs,
        }),
      });
      const data = (await res.json()) as {error?: string};
      if (!res.ok) {
        setCmsFeedback(data.error || 'Unable to publish briefing.');
        return;
      }
      setTitle('');
      setExcerpt('');
      setBodyText('');
      setCmsFeedback('Briefing published to Insights.');
      await refreshInsights();
    } catch {
      setCmsFeedback('Network error while publishing.');
    }
  };

  const handleDeleteArticle = async (slug: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/insights/${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
      if (res.ok) {
        await refreshInsights();
      }
    } catch {
      // Ignore
    }
  };

  return (
    <>
      <SeoHead
        title="Editorial Portal"
        description="Authenticated editorial management console for KAVENRIDGE GROUP OF INDUSTRIES Insights and Enquiries."
        path="/editorial"
      />

      <section className="bg-[#071321] text-white py-14 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
              Authenticated Administration
            </p>
            <h1 className="font-display text-3xl font-semibold">
              Insights & Enquiry Management
            </h1>
          </div>
          {token && (
            <button
              type="button"
              onClick={() => {
                setToken(null);
                setEnquiries([]);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border border-[#C4CBD3]/25 text-white hover:bg-white/10"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#071321] min-h-[60vh]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          {statusLoading ? (
            <p className="text-sm text-[#525F6E] dark:text-[#8995A3]">
              Verifying editorial access state...
            </p>
          ) : !token ? (
            <div className="max-w-md mx-auto p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-6">
              <div className="flex items-center gap-3 text-[#0B1B2B] dark:text-white">
                <Lock className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold">
                  {needsBootstrap ? 'Initialize Editorial Passcode' : 'Editorial Sign In'}
                </h2>
              </div>

              <p className="text-xs leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                {needsBootstrap
                  ? 'No server editorial passcode has been configured yet. Create an administrator passcode (minimum 10 characters) to secure this portal.'
                  : 'Enter the configured editorial administrator passcode to manage Insights briefings and review enquiries.'}
              </p>

              {authError && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-500/40 flex items-center gap-2 text-xs text-red-800 dark:text-red-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={needsBootstrap ? handleBootstrap : handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                  >
                    Administrator Passcode
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                  />
                </div>

                {needsBootstrap && (
                  <div>
                    <label
                      htmlFor="confirm-passcode"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Confirm Passcode
                    </label>
                    <input
                      id="confirm-passcode"
                      type="password"
                      required
                      value={confirmPasscode}
                      onChange={(e) => setConfirmPasscode(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full h-11 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
                >
                  {needsBootstrap ? 'Set Passcode & Enter' : 'Authenticate'}
                </button>
              </form>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Create Insight Form */}
              <div className="lg:col-span-6 p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-5">
                <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white flex items-center gap-2">
                  <Plus className="w-5 h-5" aria-hidden="true" />
                  <span>Publish Insights Briefing</span>
                </h2>

                {cmsFeedback && (
                  <p className="p-3 text-xs bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white">
                    {cmsFeedback}
                  </p>
                )}

                <form onSubmit={handleCreateArticle} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-1.5 text-[#0B1B2B] dark:text-[#C4CBD3]">
                      Title
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-1.5 text-[#0B1B2B] dark:text-[#C4CBD3]">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as InsightCategory)}
                        className="w-full h-10 px-3 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white"
                      >
                        {INSIGHT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-1.5 text-[#0B1B2B] dark:text-[#C4CBD3]">
                        Visual Asset
                      </label>
                      <select
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white"
                      >
                        {BUSINESS_SECTORS.map((sec) => (
                          <option key={sec.id} value={sec.image}>
                            {sec.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-1.5 text-[#0B1B2B] dark:text-[#C4CBD3]">
                      Author Desk
                    </label>
                    <input
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-1.5 text-[#0B1B2B] dark:text-[#C4CBD3]">
                      Executive Excerpt
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      className="w-full p-3 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-1.5 text-[#0B1B2B] dark:text-[#C4CBD3]">
                      Body Paragraphs (Separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={bodyText}
                      onChange={(e) => setBodyText(e.target.value)}
                      className="w-full p-3 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3]"
                  >
                    Publish Briefing
                  </button>
                </form>
              </div>

              {/* Published Briefings + Enquiries */}
              <div className="lg:col-span-6 space-y-8">
                <div className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                    Published Briefings ({insights.length})
                  </h2>
                  <div className="divide-y divide-[#DCE2E8] dark:divide-[#C4CBD3]/15 max-h-[340px] overflow-y-auto">
                    {insights.map((item) => (
                      <div key={item.slug} className="py-3 flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-[#0B1B2B] dark:text-white">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                            {item.category} · {item.publishedAt}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteArticle(item.slug)}
                          aria-label={`Remove ${item.title}`}
                          className="p-2 text-[#525F6E] hover:text-red-600 dark:text-[#8995A3] dark:hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-4">
                  <h2 className="font-display text-xl font-semibold text-[#0B1B2B] dark:text-white">
                    Recent Enquiries ({enquiries.length})
                  </h2>
                  {enquiries.length === 0 ? (
                    <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                      No enquiries submitted in this server store yet.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#DCE2E8] dark:divide-[#C4CBD3]/15 max-h-[340px] overflow-y-auto">
                      {enquiries.map((enq) => (
                        <div key={enq.referenceId} className="py-3 space-y-1 text-xs">
                          <p className="font-semibold text-[#0B1B2B] dark:text-white">
                            {enq.subject}
                          </p>
                          <p className="text-[#525F6E] dark:text-[#8995A3]">
                            {enq.fullName} ({enq.company}, {enq.country}) · {enq.email}
                          </p>
                          <p className="text-[#1C2632] dark:text-[#C4CBD3]">{enq.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

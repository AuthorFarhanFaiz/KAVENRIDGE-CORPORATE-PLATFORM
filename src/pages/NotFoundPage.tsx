import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {SeoHead} from '../components/SeoHead';

export const NotFoundPage: React.FC = () => {
  const {navigate} = useApp();

  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be located on KAVENRIDGE GROUP OF INDUSTRIES."
        path="/404"
      />
      <section className="py-28 lg:py-36 bg-white dark:bg-[#071321]">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8 space-y-6">
          <p className="font-mono-tech text-xs text-[#525F6E] dark:text-[#8995A3]">
            404 — Page Not Found
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0B1B2B] dark:text-white">
            The requested corporate page could not be found.
          </h1>
          <p className="text-base text-[#525F6E] dark:text-[#8995A3]">
            The URL may have changed or is unavailable. Return to the main corporate overview or
            explore our five business divisions.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Home</span>
            </a>
            <a
              href="/businesses"
              onClick={(e) => {
                e.preventDefault();
                navigate('/businesses');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] kr-transition"
            >
              <span>Our Businesses</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

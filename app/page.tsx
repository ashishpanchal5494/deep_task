'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';


export default function Home() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(systemPrefersDark ? 'dark' : 'light');
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  const activeTheme = mounted ? theme : 'light';

  return (
    <div data-theme={activeTheme} className='min-h-screen text-foreground bg-background overflow-x-hidden font-sans transition-colors duration-500 relative'>

      {/* Floating Theme Toggle Button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center p-3 rounded-full bg-card-bg border border-card-border shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-postit-link"
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          <div className="relative w-5 h-5">
            {/* Sun Icon */}
            <svg
              className={`w-5 h-5 text-amber-500 absolute transition-all duration-500 transform ${activeTheme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM6.16 5.1a.75.75 0 011.06 0l1.59 1.59a.75.75 0 11-1.06 1.06L6.16 6.16a.75.75 0 010-1.06zm11.68 0a.75.75 0 010 1.06l-1.59 1.59a.75.75 0 11-1.06-1.06l1.59-1.59a.75.75 0 011.06 0zM12 6.75a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5zM2.25 12a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zm16.5 0a.75.75 0 01.75-.75H21.75a.75.75 0 010 1.5H19.5a.75.75 0 01-.75-.75zm-1.89 5.16a.75.75 0 010 1.06l-1.59 1.59a.75.75 0 11-1.06-1.06l1.59-1.59a.75.75 0 011.06 0zm-9.7 0a.75.75 0 011.06 0l1.59 1.59a.75.75 0 11-1.06 1.06L7.16 18.22a.75.75 0 010-1.06zM12 18.75a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75z" />
            </svg>
            {/* Moon Icon */}
            <svg
              className={`w-5 h-5 text-indigo-400 absolute transition-all duration-500 transform ${activeTheme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                }`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" />
            </svg>
          </div>
        </button>
      </div>

      <div className=" py-8 px-4 sm:px-32 lg:px-32 ">

        {/* Header Section */}
        <header className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground transition-colors duration-500">
            Make your marketing as<br />good as the big brands
          </h1>
          <p className="mt-5 text-base sm:text-lg text-text-muted max-w-xl mx-auto font-normal transition-colors duration-500">
            Easy marketing automations right on your website. Capture more leads, grow your enrollment.
          </p>
        </header>

        {/* Grid Layout Container */}
        <main className="max-w-7x3 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2">

          {/* Card 1: Lead Management (Top Left - Column Span 7) */}
          <div className="lg:col-span-8 rounded-[0.8rem] bg-card-bg border border-card-border flex flex-col justify-between group transition-all duration-500">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">

              {/* Left Copy & Post-it */}
              <div className="md:col-span-6 flex flex-col p-8 justify-between min-h-[360px] md:min-h-0">
                <div>
                  <h2 className="text-[16px] font-medium tracking-tight text-foreground leading-[1.2] max-w-xs transition-colors duration-500">
                    Don't let another lead slip through the cracks
                  </h2>
                  <p className="mt-4 text-[12px] text-text-muted leading-relaxed font-medium transition-colors duration-500">
                    Capture interested families, track all interactions, and scale enrollment — at one location or across 100s
                  </p>
                </div>

                {/* Jermaine Rucker Post-it Note */}
                <div className="relative mt-8 md:mt-12 mr-2">
                  {/* Push Pin SVG */}
                  <div className="absolute -top-3.5 left-3.5 z-20 transform -rotate-12 transition-transform duration-300">
                    <svg className="w-7 h-7 drop-shadow-md" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#f43f5e" />
                      <circle cx="12" cy="12" r="6" fill="#e11d48" />
                      <rect x="11" y="12" width="2" height="10" rx="1" fill="#94a3b8" />
                      <circle cx="10" cy="10" r="2" fill="#fda4af" />
                    </svg>
                  </div>

                  {/* Curly Post-it Content */}
                  <div className="postit-card w-full p-6 pb-20 border border-postit-border bg-postit-bg shadow-sm transform -rotate-1 transition-all duration-500">
                    <blockquote className="text-[14px] font-bold italic text-postit-text leading-snug transition-colors duration-500">
                      "I no longer worry about not getting back to interested families in time"
                    </blockquote>
                    <div className="mt-4">
                      <cite className="not-italic block text-xs font-medium text-postit-author transition-colors duration-500">
                        Jermaine Rucker
                      </cite>
                      <span className="block text-[12px] text-postit-author font-medium transition-colors duration-500">
                        Owner at Little Minds Universe
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Table Mockup */}
              <div className="md:col-span-6 flex flex-col justify-center  ">
                <Image
                  src="/images/image2.png"
                  alt="Lead Stage Table Mockup"
                  width={400}
                  height={600}
                  className="w-full h-auto shadow-lg rounded-lg"
                  priority
                />
              </div>


            </div>
          </div>

          {/* Card 2: Predictive Enrollment (Top Right - Column Span 5) */}
          <div className="lg:col-span-4 rounded-[0.8rem] bg-card-bg border border-card-border p-8 flex flex-col justify-between group transition-all duration-500">
            <div>
              <h2 className="text-[16px] font-medium tracking-tight text-foreground leading-tight transition-colors duration-500">
                Predictive Enrollment
              </h2>
              <p className="mt-3 text-[12px] text-text-muted leading-relaxed font-medium transition-colors duration-500">
                Forecast future openings and maximize capacity with smart planning tools.
              </p>
            </div>

            {/* Interactive Stack */}
            <div className="mt-8 space-y-6">
              <Image
                src="/images/image3.png"
                alt="Lead Stage Table Mockup"
                width={600}
                height={800}
                className="w-full h-auto"
                priority
              />

            </div>
          </div>

          {/* Card 3: Child Care Website (Bottom Left - Column Span 5) */}
          <div className="lg:col-span-4 rounded-[0.8rem] bg-card-bg border border-card-border flex flex-col justify-between group transition-all duration-500">
            <div>
              <h2 className="text-[16px] pt-8 px-8 font-medium tracking-tight text-foreground leading-tight transition-colors duration-500">
                Child care websites built for enrollment
              </h2>
              <p className="mt-3 text-[12px] px-8 text-text-muted leading-relaxed font-medium transition-colors duration-500">
                Playground builds your website to drive enrollment. Our proven design grows Google traffic, and beats your competition.
              </p>
            </div>

            {/* Phone Mockup Section */}
            <div className="mt-2 flex justify-center relative">
              <Image
                src="/images/image1.png"
                alt="Lead Stage Table Mockup"
                width={250}
                height={500}
                className=" h-auto"
                priority
              />


            </div>
          </div>

          {/* Card 4: Paperless Enrollment (Bottom Right - Column Span 7) */}
          <div className="lg:col-span-8 bg-card-bg rounded-[0.8rem] border border-card-border flex flex-col justify-between group transition-all duration-500">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">

              {/* Left Copy & Carrie Hoffman Post-it */}
              <div className="md:col-span-6 flex flex-col justify-between min-h-[360px] md:min-h-0">
                <div>
                  <h2 className="text-[16px] font-medium pt-8 px-8 tracking-tight text-foreground leading-tight transition-colors duration-500">
                    Less paper, less work
                  </h2>
                  <p className="mt-3 text-[12px] px-8 text-text-muted leading-relaxed font-medium transition-colors duration-500">
                    Say goodbye to paper — and much of the work — with fully digital registration packets that autofill repetitive information.
                  </p>
                </div>

                {/* Carrie Hoffman Post-it Note */}
                <div className="relative mt-8 md:mt-12 mr-2 px-8 pb-16">
                  {/* Push Pin SVG */}
                  <div className="absolute -top-3.5 left-12 z-20 transform -rotate-12 transition-transform duration-300">
                    <svg className="w-7 h-7 drop-shadow-md" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill="#f43f5e" />
                      <circle cx="12" cy="12" r="6" fill="#e11d48" />
                      <rect x="11" y="12" width="2" height="10" rx="1" fill="#94a3b8" />
                      <circle cx="10" cy="10" r="2" fill="#fda4af" />
                    </svg>
                  </div>

                  {/* Curly Post-it Content */}
                  <div className="postit-card w-full p-6 pb-8 border border-postit-border bg-postit-bg shadow-sm transform rotate-1 transition-all duration-500">
                    <blockquote className="text-[15px] font-medium italic text-postit-text leading-snug transition-colors duration-500">
                      "Our parents jumped for joy when they saw the online paperwork packet."
                    </blockquote>
                    <div className="mt-4 flex justify-between items-end">
                      <div>
                        <cite className="not-italic block text-[10px] font-medium text-postit-author transition-colors duration-500">
                          Carrie Hoffman
                        </cite>
                        <span className="block text-[10px] text-postit-author font-medium transition-colors duration-500">
                          Office Manager at The Acorn
                        </span>
                      </div>

                      {/* Read Story link */}
                      <span


                        className="text-[10px] font-medium text-postit-link flex items-center gap-1 group/link transition-colors duration-500 "
                      >
                        Read the story
                        <span className="inline-block transform transition-transform duration-200">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Enrollment Form */}

              <div className="md:col-span-6 flex flex-col justify-center mt-18">
                <Image
                  src="/images/image4.png"
                  alt="Lead Stage Table Mockup"
                  width={400}
                  height={600}
                  className=" h-auto"
                  priority
                />
              </div>
            </div>
          </div>

        </main>


      </div>
    </div>
  );
}

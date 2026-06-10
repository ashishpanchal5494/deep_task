'use client';

import Image from 'next/image';


export default function Home() {

  return (
    <div className='min-h-screen text-[#1e1b18] bg-[#F5F1E5] overflow-x-hidden font-sans'>


      <div className=" py-8 px-4 sm:px-32 lg:px-32 ">

        {/* Header Section */}
        <header className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1e1b18]">
            Make your marketing as<br />good as the big brands
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-500 max-w-xl mx-auto font-normal">
            Easy marketing automations right on your website. Capture more leads, grow your enrollment.
          </p>
        </header>

        {/* Grid Layout Container */}
        <main className="max-w-7x3 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2">

          {/* Card 1: Lead Management (Top Left - Column Span 7) */}
          <div className="lg:col-span-8 rounded-[0.8rem] bg-[#FBFAF9] border border-zinc-100 flex flex-col justify-between group transition-all duration-300">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">

              {/* Left Copy & Post-it */}
              <div className="md:col-span-6 flex flex-col p-8 justify-between min-h-[360px] md:min-h-0">
                <div>
                  <h2 className="text-[16px] font-medium tracking-tight text-[#1e1b18] leading-[1.2] max-w-xs">
                    Don't let another lead slip through the cracks
                  </h2>
                  <p className="mt-4 text-[12px] text-zinc-500 leading-relaxed font-medium">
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
                  <div className="postit-card w-full p-6 pb-20 border border-amber-100/50 bg-[#fefdf4] shadow-sm transform -rotate-1 transition-transform duration-300">
                    <blockquote className="text-[14px] font-bold italic text-amber-950/90 leading-snug">
                      "I no longer worry about not getting back to interested families in time"
                    </blockquote>
                    <div className="mt-4">
                      <cite className="not-italic block text-xs font-medium text-gray-600">
                        Jermaine Rucker
                      </cite>
                      <span className="block text-[12px] text-gray-600 font-medium">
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
          <div className="lg:col-span-4 rounded-[0.8rem] bg-[#FBFAF9] border border-zinc-100 p-8 flex flex-col justify-between group transition-all duration-300">
            <div>
              <h2 className="text-[16px] font-medium tracking-tight text-[#1e1b18] leading-tight">
                Predictive Enrollment
              </h2>
              <p className="mt-3 text-[12px] text-zinc-500 leading-relaxed font-medium">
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
          <div className="lg:col-span-4 rounded-[0.8rem] bg-[#FBFAF9] border border-zinc-100 flex flex-col justify-between group transition-all duration-300 ">
            <div>
              <h2 className="text-[16px] pt-8 px-8 font-medium tracking-tight text-[#1e1b18] leading-tight">
                Child care websites built for enrollment
              </h2>
              <p className="mt-3 text-[12px] px-8 text-zinc-500 leading-relaxed font-medium">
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
          <div className="lg:col-span-8 bg-[#FBFAF9] rounded-[0.8rem] border border-zinc-100 flex flex-col justify-between group transition-all duration-300 ">

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">

              {/* Left Copy & Carrie Hoffman Post-it */}
              <div className="md:col-span-6 flex flex-col justify-between min-h-[360px] md:min-h-0">
                <div>
                  <h2 className="text-[16px] font-medium pt-8 px-8 tracking-tight text-[#1e1b18] leading-tight">
                    Less paper, less work
                  </h2>
                  <p className="mt-3 text-[12px] px-8 text-zinc-500 leading-relaxed font-medium">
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
                  <div className="postit-card w-full p-6 pb-8 border border-amber-100/50 bg-[#fefdf4] shadow-sm transform rotate-1 transition-transform duration-300">
                    <blockquote className="text-[15px] font-medium italic text-amber-950/90 leading-snug">
                      "Our parents jumped for joy when they saw the online paperwork packet."
                    </blockquote>
                    <div className="mt-4 flex justify-between items-end">
                      <div>
                        <cite className="not-italic block text-[10px] font-medium text-gray-500">
                          Carrie Hoffman
                        </cite>
                        <span className="block text-[10px] text-gray-500 font-medium">
                          Office Manager at The Acorn
                        </span>
                      </div>

                      {/* Read Story link */}
                      <span


                        className="text-[10px] font-medium text-orange-600 flex items-center gap-1 group/link"
                      >
                        Read the story
                        <span className="inline-block transform transition-transform duration-200 group-hover/link:translate-x-0.5">→</span>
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

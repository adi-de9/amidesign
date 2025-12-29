import React from 'react'
import Header from './components/landing-page/header'

function page() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <section className="flex flex-col items-center justify-center px-4 py-20 lg:py-32 @container bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/5 via-background-light to-background-light dark:from-primary/10 dark:via-background-dark dark:to-background-dark">
          <div className="max-w-[800px] w-full flex flex-col items-center text-center gap-10">
            <div className="flex flex-col gap-6 items-center">
              <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl dark:text-white text-slate-900">
                Design mobile apps in minutes
              </h1>
              <h2 className="text-lg font-normal leading-relaxed text-slate-600 dark:text-text-secondary sm:text-xl max-w-[640px]">
                Go from idea to beautiful app mockups instantly by chatting with AI. Streamline your workflow from concept to code.
              </h2>
            </div>
            <div className="flex flex-col w-full max-w-[640px] relative z-10">
              <div className="relative flex flex-col w-full rounded-3xl bg-white dark:bg-surface-dark shadow-2xl ring-1 ring-gray-200 dark:ring-white/10 p-2 gap-2 transition-all">
                <div className="flex p-1 bg-gray-100 dark:bg-black/40 rounded-xl mb-2">
                  <div className="flex-1">
                    <input checked className="hidden platform-radio" id="platform-mobile" name="platform" type="radio" value="mobile" />
                    <label className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-bold cursor-pointer text-slate-500 dark:text-text-secondary hover:text-slate-900 dark:hover:text-white transition-all border border-transparent" htmlFor="platform-mobile">
                      <span className="material-symbols-outlined text-[20px]">smartphone</span>
                      Mobile App
                    </label>
                  </div>
                  <div className="flex-1">
                    <input className="hidden platform-radio" id="platform-web" name="platform" type="radio" value="web" />
                    <label className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-bold cursor-pointer text-slate-500 dark:text-text-secondary hover:text-slate-900 dark:hover:text-white transition-all border border-transparent" htmlFor="platform-web">
                      <span className="material-symbols-outlined text-[20px]">laptop_mac</span>
                      Web App
                    </label>
                  </div>
                </div>
                <div className="relative w-full px-2">
                  <div className="absolute top-4 left-3 text-slate-400 dark:text-text-secondary">
                    <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>auto_awesome</span>
                  </div>
                  <textarea className="w-full resize-none rounded-xl border-0 bg-transparent pl-11 pr-4 py-3 text-lg text-slate-900 placeholder:text-slate-400 focus:ring-0 dark:text-white dark:placeholder:text-text-secondary leading-relaxed min-h-[100px]" placeholder="Describe your app idea here... 
e.g., A minimalist fitness tracker for runners..."></textarea>
                </div>
                <button className="group relative flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FF2A00] to-[#FF5533] px-8 text-xl font-black text-white shadow-xl shadow-orange-500/30 transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-orange-500/40 active:scale-[0.99]">
                  <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity hover:opacity-100 rounded-2xl"></div>
                  <span className="material-symbols-outlined" style={{ fontSize: "26px" }}>draw</span>
                  <span>Generate Design</span>
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-text-secondary flex items-center gap-6 justify-center mt-2">
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px] text-green-500">check_circle</span> Free to try</span>
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px] text-green-500">check_circle</span> No credit card required</span>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default page
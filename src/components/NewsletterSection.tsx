export default function NewsletterSection() {
  return (
    <section className="py-24 w-full">
      <div className="container px-6 mx-auto">
        <div className="glass-panel rounded-[3rem] p-16 md:p-24 relative overflow-hidden text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-white/5 blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay in sync.</h2>
            <p className="text-muted-foreground text-lg mb-10">
              Join our mailing list to receive early access to new releases, exclusive events, and audio insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-full px-8 py-4 focus:outline-none focus:border-white/30 transition-colors w-full sm:w-96 placeholder:text-white/30"
              />
              <button type="submit" className="px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

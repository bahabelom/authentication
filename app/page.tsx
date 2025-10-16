export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-6 py-12">
        <main className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <img
              className="mx-auto mb-8 dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={180}
              height={38}
            />
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              Welcome to Your App
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Get started by editing{" "}
              <code className="code-block font-mono font-semibold px-2 py-1 rounded text-sm">
                app/page.tsx
              </code>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              className="btn-primary rounded-lg flex items-center justify-center gap-2 font-medium text-sm sm:text-base h-12 px-6 sm:w-auto"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={20}
                height={20}
              />
              Deploy now
            </a>
            <a
              className="btn-secondary rounded-lg flex items-center justify-center font-medium text-sm sm:text-base h-12 px-6 w-full sm:w-auto"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read our docs
            </a>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="p-6 rounded-lg border border-border bg-accent">
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Fast Development
              </h3>
              <p className="text-muted-foreground">
                Build and iterate quickly with Next.js hot reload and modern development tools.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-accent">
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                Production Ready
              </h3>
              <p className="text-muted-foreground">
                Deploy with confidence using Vercel's optimized infrastructure and global CDN.
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border pt-8 mt-16">
          <div className="flex flex-wrap gap-6 justify-center items-center text-sm">
            <a
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                aria-hidden
                src="/file.svg"
                alt="File icon"
                width={16}
                height={16}
              />
              Learn
            </a>
            <a
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                aria-hidden
                src="/window.svg"
                alt="Window icon"
                width={16}
                height={16}
              />
              Examples
            </a>
            <a
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                aria-hidden
                src="/globe.svg"
                alt="Globe icon"
                width={16}
                height={16}
              />
              Go to nextjs.org →
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

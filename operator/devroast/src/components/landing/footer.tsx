export function Footer() {
  return (
    <footer className="border-t border-border-primary py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <span className="text-accent-green font-mono font-bold text-xl">
            &gt;
          </span>
          <span className="text-text-primary font-mono font-medium text-lg">
            devroast
          </span>
        </div>

        <div className="flex gap-12">
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-text-tertiary uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="hover:text-text-primary cursor-pointer">
                Ranking
              </li>
              <li className="hover:text-text-primary cursor-pointer">
                Roast Mode
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-mono text-xs text-text-tertiary uppercase tracking-wider">
              Social
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="hover:text-text-primary cursor-pointer">GitHub</li>
              <li className="hover:text-text-primary cursor-pointer">
                Discord
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto pt-12 text-center text-xs text-text-muted font-mono">
        © 2026 devroast. all rights reserved. no mercy for bad code.
      </div>
    </footer>
  );
}

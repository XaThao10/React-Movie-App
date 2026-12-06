import MainNav from './MainNav';

function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {children}
      </main>
      <footer className="border-t border-white/5 py-6 text-center text-sm text-neutral-500">
        Movies Hub &middot; Built with React &amp; Tailwind CSS
      </footer>
    </div>
  );
}

export default Layout;

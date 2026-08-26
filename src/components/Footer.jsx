import { ChefHat, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-amber-950 text-amber-50 mt-45">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <ChefHat size={32} className="text-amber-400" />
              <h2 className="text-2xl font-bold">Recipe Finder</h2>
            </div>

            <p className="mt-4 max-w-sm leading-7 text-amber-200">
              Discover delicious recipes, explore new flavors, and make
              something amazing in your kitchen.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>

            <ul className="mt-4 space-y-3 text-amber-200">
              <li>
                <a href="/" className="transition hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#recipes" className="transition hover:text-white">
                  Recipes
                </a>
              </li>

              
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold">Connect</h3>

            <p className="mt-4 text-amber-200">
              Follow us and stay connected.
            </p>

            
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-amber-800 pt-6 text-sm text-amber-300 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Recipe Finder. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with <Heart size={16} className="fill-current" /> by Nishant
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
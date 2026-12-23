import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation, NavLink, useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NewsletterForm from "./NewsletterForm";
import ContactDialog from "./ContactDialog";
import { useAuth } from "@/contexts/AuthContext";
import { User, LogOut, ChevronDown } from "lucide-react";
import { useHoliday } from "./Holiday";
import BrandMark from "@/components/BrandMark";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();
  const holiday = useHoliday();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();
  const onDark = location.pathname === "/" && !isScrolled && !isMenuOpen;
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const openContactModal = () => setIsContactOpen(true);
  
  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const displayName = profile?.display_name || user?.email?.split("@")[0] || "User";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Custom NavLink style function to highlight active routes
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive 
      ? "text-red-500 font-bold transition-colors"
      : `${onDark ? "text-white/75 hover:text-white" : "text-navy-dark hover:text-red-600"} font-bold transition-colors`;
  };

  return (
    <header 
      className={`${holiday ? "cid-season-rule" : ""} fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        onDark
          ? "border-white/15 bg-navy-dark/10 py-4 text-white backdrop-blur-sm"
          : "border-gray-200 bg-white/95 py-2.5 text-navy-dark shadow-sm backdrop-blur-xl"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center px-4 md:px-6">
        <Link to="/" className="group flex items-center gap-3" aria-label="Churn Is Dead — Home">
          <BrandMark className={`h-9 w-9 rounded-none border ${onDark ? "border-white/35" : "border-navy-dark"}`} />
          <div className={`font-serif text-lg font-black uppercase tracking-[-0.035em] md:text-xl ${onDark ? "text-white" : "text-navy-dark"}`}>
            Churn Is Dead
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/newsletters" className={getNavLinkClass}>
            Issues
          </NavLink>
          <NavLink to="/playbook" className={getNavLinkClass}>
            Playbooks
          </NavLink>
          <NavLink to="/about" className={getNavLinkClass}>
            About
          </NavLink>
          <NavLink to={user ? "/cs-analyzer" : "/cs-analyzer/demo"} className={getNavLinkClass}>
            CS Analyzer
          </NavLink>
          <button
            onClick={() => setIsSubscribeOpen(true)}
            className="ml-2 border border-red-600 bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white transition-colors hover:border-red-700 hover:bg-red-700"
          >
            Subscribe
          </button>

          {/* Auth section */}
          <div className="pl-4 border-l border-gray-200">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <div className="w-7 h-7 rounded-full bg-red/10 flex items-center justify-center text-red text-xs font-medium">
                      {initials}
                    </div>
                    <span className="hidden lg:inline text-navy-dark">{displayName}</span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{displayName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/cs-analyzer" className="cursor-pointer">
                      <User className="h-4 w-4 mr-2" />
                      CS Analyzer
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : null}
          </div>
        </nav>
        
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile auth button */}
          {user && (
            <div className="w-8 h-8 rounded-full bg-red/10 flex items-center justify-center text-red text-xs font-medium">
              {initials}
            </div>
          )}
          
          <Button
            variant="ghost" 
            size="icon" 
            onClick={toggleMenu}
            className={onDark ? "text-white hover:bg-white/10 hover:text-white" : "text-navy-dark"}
          >
            <span className="sr-only">Menu</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4">
          <nav className="flex flex-col space-y-4">
            <NavLink 
              to="/newsletters"
              className={({ isActive }) => 
                isActive 
                  ? "text-red-600 font-medium transition-colors px-2 py-1" 
                  : "text-navy-dark hover:text-red-600 font-medium transition-colors px-2 py-1"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Issues
            </NavLink>
            <NavLink 
              to="/playbook"
              className={({ isActive }) => 
                isActive 
                  ? "text-red-600 font-medium transition-colors px-2 py-1" 
                  : "text-navy-dark hover:text-red-600 font-medium transition-colors px-2 py-1"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Playbooks
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-red-600 font-medium transition-colors px-2 py-1"
                  : "text-navy-dark hover:text-red-600 font-medium transition-colors px-2 py-1"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink 
              to={user ? "/cs-analyzer" : "/cs-analyzer/demo"}
              className={({ isActive }) => 
                isActive 
                  ? "text-red-600 font-medium transition-colors px-2 py-1" 
                  : "text-navy-dark hover:text-red-600 font-medium transition-colors px-2 py-1"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              CS Analyzer
            </NavLink>
            <div className="pt-2">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSubscribeOpen(true);
                }}
                className="w-full py-2.5 px-4 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                Subscribe — it's free
              </button>
            </div>
            
            {/* Mobile auth options */}
            <div className="border-t border-gray-100 pt-4 mt-2">
              {user ? (
                <>
                  <div className="px-2 py-1 mb-2">
                    <p className="text-sm font-medium text-navy-dark">{displayName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleSignOut();
                    }}
                    className="text-destructive hover:text-destructive/80 font-medium transition-colors px-2 py-1 w-full text-left"
                  >
                    Sign Out
                  </button>
                </>
              ) : null}
            </div>
          </nav>
        </div>
      )}

      {/* Subscribe Modal */}
      <Dialog open={isSubscribeOpen} onOpenChange={setIsSubscribeOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-serif font-bold mb-2">Get Churn Is Dead every Tuesday</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-center text-gray-600 mb-6">
              Every Tuesday: a sharp take, a practical way forward, and something useful for your team. No fluff. No "just checking in."
            </p>
            <NewsletterForm location="hero" className="max-w-sm mx-auto" />
            <p className="text-sm mt-4 text-center text-gray-500">
              Free. Unsubscribe whenever you want.
            </p>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Contact Dialog */}
      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </header>
  );
};

export default Header;

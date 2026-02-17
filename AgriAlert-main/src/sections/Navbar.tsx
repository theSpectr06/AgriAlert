import { useState } from 'react';
import { Menu, X, Sprout, User, LogOut, ChevronDown, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '@/hooks/useTranslation';
import type { User as UserType } from '@/types';

interface NavbarProps {
  isLoggedIn: boolean;
  currentUser: UserType | null;
  onLogin: (phone: string, password: string) => boolean;
  onLogout: () => void;
}

export function Navbar({ isLoggedIn, currentUser, onLogin, onLogout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const location = useLocation();
  const { t, currentLanguage, changeLanguage } = useTranslation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const success = onLogin(phone, password);
    if (success) {
      setIsLoginOpen(false);
      setPhone('');
      setPassword('');
    } else {
      setLoginError(t('loginModal.error'));
    }
  };

  const navLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.map'), path: '/map' },
    { label: t('nav.report'), path: '/report' },
    { label: t('nav.about'), path: '/diseases' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-teal-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Sprout className="h-7 w-7 text-teal-300" />
            <span className="text-white text-xl font-bold">AgriAlert</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors font-medium ${isActive(link.path)
                  ? 'text-white border-b-2 border-white pb-1'
                  : 'text-teal-100 hover:text-white'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Language & Login/User Section */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-teal-100 hover:text-white hover:bg-white/10">
                  <Globe className="h-4 w-4 mr-1" />
                  {currentLanguage.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => changeLanguage('en')} className={currentLanguage === 'en' ? 'bg-teal-50' : ''}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('ml')} className={currentLanguage === 'ml' ? 'bg-teal-50' : ''}>
                  മലയാളം
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User/Login */}
            {isLoggedIn && currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-white hover:bg-white/10">
                    <User className="h-4 w-4 mr-2" />
                    {currentUser.name}
                    <ChevronDown className="h-4 w-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="text-sm text-gray-500">
                    {t(`nav.role_${currentUser.role === 'vet' ? 'vet' : 'farmer'}`)}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onLogout} className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    {t('nav.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => setIsLoginOpen(true)}
                className="bg-teal-500 hover:bg-teal-600 text-white"
              >
                <User className="h-4 w-4 mr-2" />
                {t('nav.login')}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => changeLanguage('en')} className={currentLanguage === 'en' ? 'bg-teal-50' : ''}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('ml')} className={currentLanguage === 'ml' ? 'bg-teal-50' : ''}>
                  മലയാളം
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:bg-white/10"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-2 px-4 text-left font-medium ${isActive(link.path)
                    ? 'text-white bg-teal-600 rounded-lg'
                    : 'text-teal-100 hover:text-white'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              {!isLoggedIn && (
                <Button
                  onClick={() => {
                    setIsLoginOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="bg-teal-500 hover:bg-teal-600 text-white mx-4 mt-2"
                >
                  <User className="h-4 w-4 mr-2" />
                  {t('nav.login')}
                </Button>
              )}
              {isLoggedIn && (
                <Button
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  variant="ghost"
                  className="text-red-400 hover:text-red-300 mx-4 justify-start"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {t('nav.logout')}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sprout className="h-6 w-6 text-teal-600" />
              {t('loginModal.title')}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleLogin} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="phone">{t('loginModal.phone')}</Label>
              <Input
                id="phone"
                type="tel"
                placeholder={t('loginModal.phone')}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t('loginModal.password')}</Label>
              <Input
                id="password"
                type="password"
                placeholder={t('loginModal.password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-500">{loginError}</p>
            )}
            <div className="text-sm text-gray-500">
              <p>{t('loginModal.demoCredentials')}</p>
              <p>{t('loginModal.demoFarmer')}</p>
              <p>{t('loginModal.demoVet')}</p>
            </div>
            <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
              {t('loginModal.loginBtn')}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </nav>
  );
}

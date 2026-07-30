import * as React from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"
import { Menu, X, User, Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ThemeToggle"

interface NavItem {
  label: string
  id: string
}

interface NavbarProps {
  items: NavItem[]
  activeId: string
  onItemClick: (id: string) => void
  user?: any
  onLogin?: () => void
  onProfileClick?: () => void
  logo?: React.ReactNode
  className?: string
}

export function Navbar({
  items,
  activeId,
  onItemClick,
  user,
  onLogin,
  onProfileClick,
  logo,
  className,
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const { scrollY } = useScroll()
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"]
  )
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  )

  const borderOpacity = useTransform(
    scrollY,
    [0, 50],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.05)"]
  )

  return (
    <motion.header
      style={{ 
        backgroundColor: backgroundColor,
        backdropFilter: backdropBlur,
        borderColor: borderOpacity
      }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-24 border-b flex items-center transition-all",
        className
      )}
    >
      <div className="max-w-7xl mx-auto w-full px-8 flex items-center justify-between">
        {/* Logo */}
        <div onClick={() => onItemClick('home')} className="cursor-pointer">
          {logo || (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground font-black text-xl">D</div>
              <span className="font-black text-xl tracking-tighter">DAYO'S KITCHEN</span>
            </div>
          )}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={cn(
                "text-sm font-black uppercase tracking-widest transition-all relative py-2",
                activeId === item.id 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
              {activeId === item.id && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 mr-4">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10">
              <Bell className="w-5 h-5" />
            </Button>
          </div>

          {user ? (
            <button 
              onClick={onProfileClick}
              className="flex items-center gap-3 pl-2 pr-4 py-2 bg-muted rounded-full hover:bg-muted/80 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <User className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm hidden md:block">{user.name.split(' ')[0]}</span>
            </button>
          ) : (
            <Button 
              onClick={onLogin}
              className="rounded-full px-8 h-12 font-black uppercase tracking-widest text-xs"
            >
              Sign In
            </Button>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 bg-muted rounded-2xl"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-card border-b border-muted p-8 lg:hidden space-y-6 shadow-2xl"
          >
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onItemClick(item.id)
                  setIsOpen(false)
                }}
                className={cn(
                  "block w-full text-left text-2xl font-black tracking-tight",
                  activeId === item.id ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-6 border-t border-muted flex items-center justify-between">
              <ThemeToggle />
              {!user && <Button onClick={onLogin} className="w-full ml-4 h-14 rounded-2xl font-black">Get Started</Button>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

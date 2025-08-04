import { motion } from "framer-motion";
import { Home, ImageIcon, CheckSquare, Settings, Moon, Sun, Timer, Sparkles, Palette } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "@/contexts/LanguageProvider";
import { Button } from "./ui/button";

const navItems = [
  { path: "/dashboard", icon: Home, labelKey: "nav.home" },
  { path: "/moodboard", icon: ImageIcon, labelKey: "nav.moodboard" },
  { path: "/cards", icon: Sparkles, labelKey: "nav.cards" },
  { path: "/tasks", icon: CheckSquare, labelKey: "nav.tasks" },
  { path: "/pomodoro", icon: Timer, labelKey: "pomodoro.title" },
  { path: "/themes", icon: Palette, labelKey: "nav.themes" },
  { path: "/settings", icon: Settings, labelKey: "nav.settings" },
];

export default function Navigation() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 glass dark:glass-dark border-t"
    >
      <div className="flex items-center justify-around px-2 py-3 max-w-md mx-auto">
        {navItems.map(({ path, icon: Icon, labelKey }) => {
          const isActive = location.pathname === path;
          return (
            <Link key={path} to={path} className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-2xl transition-colors ${
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <Icon className="h-5 w-5" />
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-2xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="p-2 rounded-2xl"
        >
          {theme === "light" ? (
            <Moon className="h-5 w-5" />
          ) : (
            <Sun className="h-5 w-5" />
          )}
        </Button>
      </div>
    </motion.nav>
  );
}
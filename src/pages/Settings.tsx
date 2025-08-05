import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/contexts/LanguageProvider";
import { useAnimation } from "@/contexts/AnimationProvider";
import { 
  Monitor, 
  Moon, 
  Sun, 
  Download, 
  Trash2, 
  Globe,
  Palette,
  Sparkles,
  Snowflake,
  Circle,
  Bug
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { theme, effectiveTheme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { animationType, setAnimationType, isAnimationEnabled, setIsAnimationEnabled } = useAnimation();
  const { toast } = useToast();

  const exportData = () => {
    const allData = {
      moodboard: JSON.parse(localStorage.getItem('moodspace-moodboard') || '[]'),
      tasks: {},
      moods: {},
      settings: {
        theme,
        language,
      },
      exportDate: new Date().toISOString(),
    };

    // Collect all task and mood data by date
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('tasks-')) {
        const date = key.replace('tasks-', '');
        allData.tasks[date] = JSON.parse(localStorage.getItem(key) || '[]');
      } else if (key?.startsWith('mood-')) {
        const date = key.replace('mood-', '');
        allData.moods[date] = JSON.parse(localStorage.getItem(key) || '{}');
      }
    }

    const dataStr = JSON.stringify(allData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `moodspace-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Export successful",
      description: "Your data has been exported to JSON file",
    });
  };

  const clearAllData = () => {
    if (window.confirm(t('settings.clear.confirm'))) {
      // Clear all MoodSpace data
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (
          key.startsWith('moodspace-') ||
          key.startsWith('tasks-') ||
          key.startsWith('mood-')
        )) {
          keysToRemove.push(key);
        }
      }
      
      keysToRemove.forEach(key => localStorage.removeItem(key));
      
      toast({
        title: "Data cleared",
        description: "All your data has been deleted",
        variant: "destructive",
      });
      
      // Refresh the page to reset state
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h1 className="text-3xl font-light text-foreground mb-2 font-dm-sans">
            {t('settings.title')}
          </h1>
        </motion.div>

        {/* Theme Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-medium text-foreground">
                {t('settings.theme.title')}
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                onClick={() => setTheme("light")}
                className="flex items-center gap-2 h-auto py-4 rounded-2xl"
              >
                <Sun className="w-5 h-5" />
                {t('settings.theme.light')}
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                onClick={() => setTheme("dark")}
                className="flex items-center gap-2 h-auto py-4 rounded-2xl"
              >
                <Moon className="w-5 h-5" />
                {t('settings.theme.dark')}
              </Button>
              <Button
                variant={theme === "system" ? "default" : "outline"}
                onClick={() => setTheme("system")}
                className="flex items-center gap-2 h-auto py-4 rounded-2xl"
              >
                <Monitor className="w-5 h-5" />
                Système
              </Button>
            </div>
            {theme === "system" && (
              <div className="mt-3 text-sm text-muted-foreground text-center">
                Mode actuel : {effectiveTheme === "dark" ? "Sombre" : "Clair"}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Language Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-medium text-foreground">
                {t('settings.language.title')}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={language === "fr" ? "default" : "outline"}
                onClick={() => setLanguage("fr")}
                className="flex items-center gap-2 h-auto py-4 rounded-2xl"
              >
                🇫🇷 {t('settings.language.french')}
              </Button>
              <Button
                variant={language === "en" ? "default" : "outline"}
                onClick={() => setLanguage("en")}
                className="flex items-center gap-2 h-auto py-4 rounded-2xl"
              >
                🇬🇧 {t('settings.language.english')}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Animation Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-medium text-foreground">
                Animations de fond
              </h2>
            </div>
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-foreground">Activer les animations</span>
              <Switch
                checked={isAnimationEnabled}
                onCheckedChange={setIsAnimationEnabled}
              />
            </div>

            {isAnimationEnabled && (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground mb-3">
                  Choisissez le type d'animation de fond
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={animationType === "bubbles" ? "default" : "outline"}
                    onClick={() => setAnimationType("bubbles")}
                    className="flex items-center gap-2 h-auto py-3 rounded-2xl"
                  >
                    <Circle className="w-4 h-4" />
                    Bulles
                  </Button>
                  <Button
                    variant={animationType === "snow" ? "default" : "outline"}
                    onClick={() => setAnimationType("snow")}
                    className="flex items-center gap-2 h-auto py-3 rounded-2xl"
                  >
                    <Snowflake className="w-4 h-4" />
                    Neige
                  </Button>
                  <Button
                    variant={animationType === "particles" ? "default" : "outline"}
                    onClick={() => setAnimationType("particles")}
                    className="flex items-center gap-2 h-auto py-3 rounded-2xl"
                  >
                    <Sparkles className="w-4 h-4" />
                    Particules
                  </Button>
                  <Button
                    variant={animationType === "fireflies" ? "default" : "outline"}
                    onClick={() => setAnimationType("fireflies")}
                    className="flex items-center gap-2 h-auto py-3 rounded-2xl"
                  >
                    <Bug className="w-4 h-4" />
                    Lucioles
                  </Button>
                </div>
                <Button
                  variant={animationType === "none" ? "default" : "outline"}
                  onClick={() => setAnimationType("none")}
                  className="w-full h-auto py-3 rounded-2xl"
                >
                  Aucune animation
                </Button>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Data Export */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <Download className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-medium text-foreground">
                {t('settings.export.title')}
              </h2>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              {t('settings.export.desc')}
            </p>
            <Button
              onClick={exportData}
              className="w-full rounded-2xl"
            >
              <Download className="w-4 h-4 mr-2" />
              {t('settings.export.button')}
            </Button>
          </Card>
        </motion.div>

        {/* Clear Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <Trash2 className="w-5 h-5 text-destructive" />
              <h2 className="text-lg font-medium text-foreground">
                {t('settings.clear.title')}
              </h2>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              {t('settings.clear.desc')}
            </p>
            <Button
              variant="destructive"
              onClick={clearAllData}
              className="w-full rounded-2xl"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              {t('settings.clear.button')}
            </Button>
          </Card>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="p-6 bg-primary/5 border-primary/20 text-center">
            <h3 className="text-lg font-medium text-foreground mb-2">
              MoodSpace v1.0
            </h3>
            <p className="text-muted-foreground text-sm">
              {language === 'fr' 
                ? 'Votre espace zen pour créer, ressentir et s\'organiser'
                : 'Your zen space to create, feel and organize'
              }
            </p>
            <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
              <span>✅ Hors ligne</span>
              <span>🔒 Privé</span>
              <span>🎨 Open Source</span>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
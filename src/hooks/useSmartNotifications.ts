import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function useSmartNotifications() {
  const { toast } = useToast();
  const [hasShownWelcome, setHasShownWelcome] = useState(false);

  useEffect(() => {
    // Welcome notification for new users
    const hasVisited = localStorage.getItem('moodspace-visited');
    if (!hasVisited && !hasShownWelcome) {
      setTimeout(() => {
        toast({
          title: "Bienvenue dans MoodSpace ! 🌟",
          description: "Appuyez sur Shift+? pour voir les raccourcis clavier",
          duration: 5000,
        });
        setHasShownWelcome(true);
        localStorage.setItem('moodspace-visited', 'true');
      }, 2000);
    }

    // Productivity reminders based on time
    const checkTimeAndNotify = () => {
      const hour = new Date().getHours();
      const lastReminder = localStorage.getItem('last-productivity-reminder');
      const today = new Date().toDateString();

      if (lastReminder !== today) {
        if (hour >= 9 && hour <= 11) {
          setTimeout(() => {
            toast({
              title: "Moment productif ! 🚀",
              description: "C'est le moment idéal pour organiser tes tâches",
              duration: 4000,
            });
            localStorage.setItem('last-productivity-reminder', today);
          }, 10000);
        } else if (hour >= 14 && hour <= 16) {
          setTimeout(() => {
            toast({
              title: "Pause créative ? 🎨",
              description: "Pourquoi ne pas créer quelque chose dans ton moodboard ?",
              duration: 4000,
            });
            localStorage.setItem('last-productivity-reminder', today);
          }, 10000);
        }
      }
    };

    // Check immediately and then every hour
    checkTimeAndNotify();
    const interval = setInterval(checkTimeAndNotify, 60 * 60 * 1000);

    // Encouragement for task completion
    const checkTaskCompletion = () => {
      const today = new Date().toISOString().split('T')[0];
      const tasks = JSON.parse(localStorage.getItem(`tasks-${today}`) || '[]');
      const completedTasks = tasks.filter((task: any) => task.completed);
      
      const lastEncouragement = localStorage.getItem('last-encouragement');
      const lastCount = parseInt(localStorage.getItem('last-completed-count') || '0');
      
      if (completedTasks.length > lastCount && completedTasks.length > 0 && lastEncouragement !== today) {
        const messages = [
          "Excellent travail ! 🎉",
          "Tu es en feu ! 🔥",
          "Continue comme ça ! ⭐",
          "Impressionnant ! 💪",
          "Tu déchires ! 🌟"
        ];
        
        toast({
          title: messages[Math.floor(Math.random() * messages.length)],
          description: `${completedTasks.length} tâche${completedTasks.length > 1 ? 's' : ''} terminée${completedTasks.length > 1 ? 's' : ''} aujourd'hui !`,
          duration: 3000,
        });
        
        localStorage.setItem('last-encouragement', today);
        localStorage.setItem('last-completed-count', completedTasks.length.toString());
      }
    };

    // Check task completion every 30 seconds when tab is active
    const taskInterval = setInterval(checkTaskCompletion, 30000);

    // Cleanup
    return () => {
      clearInterval(interval);
      clearInterval(taskInterval);
    };
  }, [toast, hasShownWelcome]);

  // Notification for theme changes
  const notifyThemeChange = (themeName: string) => {
    toast({
      title: "Nouveau style appliqué ! ✨",
      description: `Thème "${themeName}" activé avec succès`,
      duration: 2000,
    });
  };

  // Notification for exports and achievements
  const notifySuccess = (action: string, details?: string) => {
    const successMessages = {
      export: "Données exportées ! 📦",
      save: "Sauvegardé ! 💾",
      create: "Créé avec succès ! ✨",
      complete: "Terminé ! ✅",
      delete: "Supprimé ! 🗑️"
    };

    toast({
      title: successMessages[action as keyof typeof successMessages] || "Action réussie !",
      description: details || "L'action a été effectuée avec succès",
      duration: 2500,
    });
  };

  return {
    notifyThemeChange,
    notifySuccess
  };
}
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Heart, Sun, Cloud, CloudRain, Music, Smile, Meh, Frown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageProvider";
import MoodHistory from "@/components/MoodHistory";
import MoodCalculation from "@/components/MoodCalculation";
import AIChatBubble from "@/components/AIChatBubble";

const weatherMoods = [
  { icon: Sun, labelKey: "dashboard.weather.sunny", value: "sunny" },
  { icon: Cloud, labelKey: "dashboard.weather.cloudy", value: "cloudy" },
  { icon: CloudRain, labelKey: "dashboard.weather.rainy", value: "rainy" },
];

const emotionMoods = [
  { icon: Smile, labelKey: "dashboard.emotion.happy", value: "happy", color: "text-green-500" },
  { icon: Meh, labelKey: "dashboard.emotion.neutral", value: "neutral", color: "text-yellow-500" },
  { icon: Frown, labelKey: "dashboard.emotion.sad", value: "sad", color: "text-blue-500" },
];

export default function Dashboard() {
  const { t } = useLanguage();
  const [dailyMessage, setDailyMessage] = useState("");
  const [selectedWeather, setSelectedWeather] = useState("");
  const [selectedEmotion, setSelectedEmotion] = useState("");
  const [currentMusic, setCurrentMusic] = useState("");

  // Load saved data
  useEffect(() => {
    const today = new Date().toDateString();
    const savedData = localStorage.getItem(`mood-${today}`);
    if (savedData) {
      const data = JSON.parse(savedData);
      setDailyMessage(data.message || "");
      setSelectedWeather(data.weather || "");
      setSelectedEmotion(data.emotion || "");
      setCurrentMusic(data.music || "");
    }
  }, []);

  // Save data automatically
  useEffect(() => {
    const today = new Date().toDateString();
    const data = {
      message: dailyMessage,
      weather: selectedWeather,
      emotion: selectedEmotion,
      music: currentMusic,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(`mood-${today}`, JSON.stringify(data));
  }, [dailyMessage, selectedWeather, selectedEmotion, currentMusic]);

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
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-light text-foreground mb-2 font-dm-sans">
            {t('dashboard.greeting')}
          </h1>
          <p className="text-muted-foreground">
            {new Date().toLocaleDateString("fr-FR", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </p>
        </motion.div>

        {/* Daily Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-medium text-foreground">
                {t('dashboard.today')}
              </h2>
            </div>
            <Textarea
              placeholder={t('dashboard.message.placeholder')}
              value={dailyMessage}
              onChange={(e) => setDailyMessage(e.target.value)}
              className="min-h-[100px] bg-background/50 border-border/50 focus:border-primary/50 transition-colors resize-none"
            />
          </Card>
        </motion.div>

        {/* Mood Selectors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          {/* Weather Mood */}
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <h3 className="text-lg font-medium text-foreground mb-4">
              {t('dashboard.weather.title')}
            </h3>
            <div className="flex gap-3">
              {weatherMoods.map((mood) => (
                <Button
                  key={mood.value}
                  variant={selectedWeather === mood.value ? "default" : "outline"}
                  onClick={() => setSelectedWeather(mood.value)}
                  className="flex-1 group flex flex-col items-center gap-2 h-auto py-4 rounded-2xl"
                >
                  <mood.icon className="w-6 h-6" />
                  <span className="text-sm">{t(mood.labelKey)}</span>
                </Button>
              ))}
            </div>
          </Card>

          {/* Emotion Mood */}
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <h3 className="text-lg font-medium text-foreground mb-4">
              {t('dashboard.emotion.title')}
            </h3>
            <div className="flex gap-3">
              {emotionMoods.map((mood) => (
                <Button
                  key={mood.value}
                  variant={selectedEmotion === mood.value ? "default" : "outline"}
                  onClick={() => setSelectedEmotion(mood.value)}
                  className="flex-1 flex flex-col items-center gap-2 h-auto py-4 rounded-2xl"
                >
                  <mood.icon className={`w-6 h-6 ${selectedEmotion === mood.value ? "text-white" : mood.color}`} />
                  <span className="text-sm">{t(mood.labelKey)}</span>
                </Button>
              ))}
            </div>
          </Card>

          {/* Music Mood */}
          <Card className="p-6 bg-card/60 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Music className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-medium text-foreground">
                {t('dashboard.music.title')}
              </h3>
            </div>
            <Textarea
              placeholder={t('dashboard.music.placeholder')}
              value={currentMusic}
              onChange={(e) => setCurrentMusic(e.target.value)}
              className="min-h-[80px] bg-background/50 border-border/50 focus:border-primary/50 transition-colors resize-none"
            />
          </Card>
        </motion.div>

        {/* Daily Summary */}
        {(dailyMessage || selectedWeather || selectedEmotion || currentMusic) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="text-lg font-medium text-foreground mb-3">
                {t('dashboard.summary.title')}
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                {selectedWeather && (
                  <p>🌤️ {t('dashboard.weather.title')} : {t(weatherMoods.find(m => m.value === selectedWeather)?.labelKey || '')}</p>
                )}
                {selectedEmotion && (
                  <p>💭 {t('dashboard.emotion.title')} : {t(emotionMoods.find(m => m.value === selectedEmotion)?.labelKey || '')}</p>
                )}
                {currentMusic && (
                  <p>🎵 {t('dashboard.music.title')} {t('dashboard.music.placeholder').toLowerCase()}</p>
                )}
                {dailyMessage && (
                  <p>💝 Message personnel enregistré</p>
                )}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Mood History Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <MoodHistory />
        </motion.div>

        {/* Mood Calculation Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8"
        >
          <MoodCalculation />
        </motion.div>
      </motion.div>
      <AIChatBubble />
    </div>
  );
}
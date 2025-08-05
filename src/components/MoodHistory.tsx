import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageProvider";
import { Calendar, TrendingUp } from "lucide-react";

// Données d'exemple pour la semaine
const mockWeekData = [
  { day: 'Lun', mood: 7, weather: 'sunny' },
  { day: 'Mar', mood: 5, weather: 'cloudy' },
  { day: 'Mer', mood: 8, weather: 'sunny' },
  { day: 'Jeu', mood: 6, weather: 'rainy' },
  { day: 'Ven', mood: 9, weather: 'sunny' },
  { day: 'Sam', mood: 8, weather: 'cloudy' },
  { day: 'Dim', mood: 7, weather: 'sunny' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-foreground font-medium">{`${label}`}</p>
        <p className="text-primary">
          {`Humeur : ${payload[0].value}/10`}
        </p>
      </div>
    );
  }
  return null;
};

export default function MoodHistory() {
  const { t } = useLanguage();
  
  const averageMood = mockWeekData.reduce((sum, day) => sum + day.mood, 0) / mockWeekData.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="w-full max-w-4xl mx-auto"
    >
      <Card className="bg-card/60 backdrop-blur-sm border border-border/50">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-primary" />
            <CardTitle className="text-2xl font-light text-foreground">
              Historique de la semaine
            </CardTitle>
          </div>
          <p className="text-muted-foreground">
            Votre évolution émotionnelle des 7 derniers jours
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 rounded-2xl bg-primary/10">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Moyenne</span>
              </div>
              <p className="text-2xl font-bold text-primary">
                {averageMood.toFixed(1)}/10
              </p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-accent/10">
              <span className="text-sm font-medium text-foreground block mb-2">Meilleur jour</span>
              <p className="text-2xl font-bold text-accent">
                {mockWeekData.find(d => d.mood === Math.max(...mockWeekData.map(d => d.mood)))?.day}
              </p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-secondary/10">
              <span className="text-sm font-medium text-foreground block mb-2">Tendance</span>
              <p className="text-2xl font-bold text-secondary-foreground">
                📈 Positive
              </p>
            </div>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockWeekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  domain={[0, 10]}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <p className="text-center text-sm text-muted-foreground mt-4">
            Cliquez sur les points pour voir les détails de chaque journée
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
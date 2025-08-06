import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Calculator, TrendingUp, Clock, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageProvider";

export default function MoodCalculation() {
  const { t } = useLanguage();

  const calculationFactors = [
    {
      icon: Star,
      title: "Évaluation directe",
      description: "Note donnée par l'utilisateur (1-10)",
      weight: "40%",
      color: "text-yellow-500"
    },
    {
      icon: Clock,
      title: "Fréquence d'utilisation",
      description: "Régularité des entrées d'humeur",
      weight: "25%",
      color: "text-blue-500"
    },
    {
      icon: TrendingUp,
      title: "Tendance récente",
      description: "Évolution sur les 7 derniers jours",
      weight: "35%",
      color: "text-green-500"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="glass dark:glass-dark border border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Calculator className="h-5 w-5 text-primary" />
            Comment calculons-nous votre note d'humeur ?
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Votre note d'humeur est calculée selon une formule intelligente qui prend en compte plusieurs facteurs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {calculationFactors.map((factor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-card/50 border border-border/30"
            >
              <factor.icon className={`h-5 w-5 mt-0.5 ${factor.color}`} />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{factor.title}</h4>
                <p className="text-sm text-muted-foreground">{factor.description}</p>
                <span className="text-xs font-medium text-primary">Poids: {factor.weight}</span>
              </div>
            </motion.div>
          ))}
          
          <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <h4 className="font-medium text-foreground mb-2">Formule de calcul :</h4>
            <p className="text-sm text-muted-foreground">
              <code className="bg-muted/50 px-2 py-1 rounded text-xs text-foreground/90">
                Score = (Note × 0.4) + (Fréquence × 0.25) + (Tendance × 0.35)
              </code>
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
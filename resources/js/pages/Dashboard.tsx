import { useEffect, useState } from 'react'
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { CalendarPlus, UserPlus, Users, Wallet, Activity, CalendarCheck } from "lucide-react";
import { formatCurrency, formatDate, rendezVous, RendezVous, Soin } from "@/data/mock"; // garde juste les helpers
import { useNavigate } from "react-router-dom";

interface StatCard {
  label: string;
  value: string | number;
  icon: typeof Users;
  trend: string;
  color: string;
}

export default function Dashboard() {
  const nav = useNavigate();
  const [dashData, setDashData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => {
        setDashData(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Chargement...</div>

  const stats = [
    { label: "Patients actifs", value: dashData.stats.patients_actifs, icon: Users, trend: "+12 ce mois", color: "bg-primary-soft text-primary" },
    { label: "RDV aujourd'hui", value: dashData.stats.rdv_aujourdhui, icon: CalendarCheck, trend: "4 en attente", color: "bg-accent-soft text-accent" },
    { label: "Actes du mois", value: dashData.stats.actes_mois, icon: Activity, trend: "+8% vs avril", color: "bg-success-soft text-success" },
    { label: "Encaissements", value: formatCurrency(dashData.stats.encaissements), icon: Wallet, trend: "Mois en cours", color: "bg-warning-soft text-warning" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tableau de bord"
        description="Vue d'ensemble de l'activité du cabinet"
        actions={
          <>
            <Button variant="outline" onClick={() => nav("/rendez-vous")}>
              <CalendarPlus className="h-4 w-4 mr-2" /> Nouveau RDV
            </Button>
            <Button onClick={() => nav("/patients/nouveau")}>
              <UserPlus className="h-4 w-4 mr-2" /> Nouveau patient
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s: StatCard) => (
          <div key={s.label} className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="text-2xl font-display font-bold mt-1">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-2">{s.trend}</div>
              </div>
              <div className={`h-10 w-10 rounded-lg grid place-items-center ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Derniers actes réalisés</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Date</th><th>Patient</th><th>Acte</th><th>Médecin</th><th className="text-right">Montant</th><th>Statut</th></tr></thead>
              <tbody>
                {dashData?.derniers_soins.slice(0, 5).map((s: Soin) => (
                  <tr key={s.id}>
                    <td className="text-muted-foreground">{formatDate(s.date)}</td>
                    <td className="font-medium">{s.patientNom}</td>
                    <td>{s.acte}</td>
                    <td className="text-muted-foreground">{s.medecin}</td>
                    <td className="text-right font-medium">{formatCurrency(s.montant)}</td>
                    <td>
                      <StatusBadge variant={s.statutPaiement === "Payé" ? "success" : s.statutPaiement === "Partiel" ? "warning" : "destructive"}>
                        {s.statutPaiement}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Prochains rendez-vous</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dashData?.prochains_rdv.slice(0, 5).map((r: RendezVous) => (
              <div key={r.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 hover:bg-primary-soft/40 transition-colors">
                <div className="h-12 w-12 rounded-lg bg-card border border-border grid place-items-center text-center leading-tight">
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase">{new Date(r.date).toLocaleDateString("fr-FR", { month: "short" })}</div>
                    <div className="text-sm font-bold">{new Date(r.date).getDate()}</div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{r.patient}</div>
                  <div className="text-xs text-muted-foreground truncate">{r.heure} · {r.motif}</div>
                </div>
                <StatusBadge variant={r.statut === "Confirmé" ? "success" : r.statut === "En attente" ? "warning" : "destructive"}>
                  {r.statut}
                </StatusBadge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useParams, useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { ArrowLeft, Plus, Receipt, FileText, AlertCircle } from "lucide-react";
import { odfPatients, formatCurrency, formatDate } from "@/data/mock";

const suivi = [
  { date: "2025-01-15", actes: "Pose appareil multi-attache", remarque: "Bonne tolérance", prochainActe: "Activation", rdv: "2025-02-15" },
  { date: "2025-02-15", actes: "Activation arc 0.16", remarque: "Hygiène à améliorer", prochainActe: "Changement arc", rdv: "2025-03-20" },
  { date: "2025-03-20", actes: "Changement arc 0.18", remarque: "RAS", prochainActe: "Activation", rdv: "2025-04-25" },
  { date: "2025-04-25", actes: "Activation + élastiques classe II", remarque: "Coopération bonne", prochainActe: "Contrôle", rdv: "2025-05-30" },
];

export default function OdfDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const dossier = odfPatients.find(o => o.id === id) ?? odfPatients[0];

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" onClick={() => nav("/odf")} className="-ml-2 text-muted-foreground">
        <ArrowLeft className="h-4 w-4 mr-2" />Retour ODF
      </Button>

      <PageHeader
        title={`Dossier ODF — ${dossier.nom}`}
        description={`${dossier.semestre} · ${formatDate(dossier.dateDebut)} → ${formatDate(dossier.dateFin)}`}
        actions={
          <>
            <StatusBadge variant={dossier.statut === "Terminé" ? "success" : "warning"}>{dossier.statut}</StatusBadge>
            <Button variant="outline"><Receipt className="h-4 w-4 mr-2" />Devis</Button>
            <Button><Plus className="h-4 w-4 mr-2" />Ajouter consultation</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatBox label="Montant total" value={formatCurrency(dossier.montantTotal)} />
        <StatBox label="Encaissé" value={formatCurrency(dossier.montantPaye)} accent="success" />
        <StatBox label="Solde" value={formatCurrency(dossier.solde)} accent={dossier.solde > 0 ? "destructive" : "success"} />
      </div>

      <Tabs defaultValue="etatcivil" className="space-y-4">
        <TabsList className="bg-muted/60 flex-wrap h-auto">
          <TabsTrigger value="etatcivil">État civil</TabsTrigger>
          <TabsTrigger value="entretien">Entretien (anamnèse)</TabsTrigger>
          <TabsTrigger value="radio">Prescription radio</TabsTrigger>
          <TabsTrigger value="suivi">Suivi orthodontique</TabsTrigger>
          <TabsTrigger value="historique">Historique semestres</TabsTrigger>
          <TabsTrigger value="finance">Devis · Factures · Reçus</TabsTrigger>
        </TabsList>

        <TabsContent value="etatcivil">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">État civil</CardTitle></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 text-sm">
              <Field label="Nom & prénom" value={dossier.nom} />
              <Field label="Référence patient" value={dossier.patientRef} />
              <Field label="Date de naissance" value="14/03/2008" />
              <Field label="Sexe" value="Féminin" />
              <Field label="Téléphone" value="+213 661 23 45 67" />
              <Field label="Adresse" value="Hydra, Alger" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="entretien">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">Anamnèse</CardTitle></CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 text-sm">
              <Field label="Motif de consultation" value="Encombrement dentaire antérieur" />
              <Field label="Antécédents médicaux" value="RAS" />
              <Field label="Antécédents dentaires" value="Extractions des 4 dents de sagesse" />
              <Field label="Habitudes" value="Aucune parafonction signalée" />
              <Field label="Allergies" value="Aucune" />
              <Field label="Traitement en cours" value="Aucun" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="radio">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">Prescriptions radiologiques</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/40"><span>Panoramique dentaire</span><StatusBadge variant="success">Reçu</StatusBadge></div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/40"><span>Téléradiographie de profil</span><StatusBadge variant="success">Reçu</StatusBadge></div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/40"><span>CBCT secteur 1</span><StatusBadge variant="warning">En attente</StatusBadge></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suivi">
          <Card className="shadow-soft overflow-hidden">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Suivi orthodontique</CardTitle>
              <Button size="sm"><Plus className="h-4 w-4 mr-2" />Nouvelle séance</Button>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>Date</th><th>Actes</th><th>Remarque</th><th>Prochain acte</th><th>Prochain RDV</th></tr></thead>
                <tbody>
                  {suivi.map((s, i) => (
                    <tr key={i}>
                      <td className="whitespace-nowrap">{formatDate(s.date)}</td>
                      <td className="font-medium">{s.actes}</td>
                      <td className="text-muted-foreground">{s.remarque}</td>
                      <td>{s.prochainActe}</td>
                      <td className="text-primary">{formatDate(s.rdv)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="historique">
          <Card className="shadow-soft p-6">
            <div className="space-y-3">
              {odfPatients.map(o => (
                <div key={o.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <div className="font-medium">{o.semestre}</div>
                    <div className="text-xs text-muted-foreground">{formatDate(o.dateDebut)} → {formatDate(o.dateFin)}</div>
                  </div>
                  <StatusBadge variant={o.statut === "Terminé" ? "success" : "warning"}>{o.statut}</StatusBadge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="finance">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="shadow-soft p-5"><div className="flex items-center gap-2 text-muted-foreground"><FileText className="h-4 w-4" /><span className="text-sm">Devis</span></div><div className="text-2xl font-display font-bold mt-2">3</div></Card>
            <Card className="shadow-soft p-5"><div className="flex items-center gap-2 text-muted-foreground"><Receipt className="h-4 w-4" /><span className="text-sm">Factures</span></div><div className="text-2xl font-display font-bold mt-2">6</div></Card>
            <Card className="shadow-soft p-5"><div className="flex items-center gap-2 text-warning"><AlertCircle className="h-4 w-4" /><span className="text-sm">Alertes</span></div><div className="text-2xl font-display font-bold mt-2 text-destructive">2 retards</div></Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <div><div className="text-xs text-muted-foreground">{label}</div><div className="font-medium mt-0.5">{value}</div></div>;
}
function StatBox({ label, value, accent }: { label: string; value: string; accent?: "success" | "destructive" }) {
  const c = accent === "success" ? "text-success" : accent === "destructive" ? "text-destructive" : "text-foreground";
  return <Card className="shadow-soft p-5"><div className="text-sm text-muted-foreground">{label}</div><div className={`text-2xl font-display font-bold mt-1 ${c}`}>{value}</div></Card>;
}

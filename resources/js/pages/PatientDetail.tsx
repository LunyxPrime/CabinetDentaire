import { useParams, useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { patients, soins, odfPatients, formatCurrency, formatDate } from "@/data/mock";
import {
  ArrowLeft, Plus, CreditCard, Phone, Mail, MapPin, Cake, IdCard,
  FileText, ImageIcon, Receipt, AlertCircle, Stethoscope, Activity
} from "lucide-react";

export default function PatientDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const patient = patients.find(p => p.id === id) ?? patients[0];
  const patientSoins = soins.filter(s => s.patientRef === patient.ref);
  const patientOdf = odfPatients.filter(o => o.patientRef === patient.ref);

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" onClick={() => nav("/patients")} className="text-muted-foreground -ml-2">
        <ArrowLeft className="h-4 w-4 mr-2" />Retour aux patients
      </Button>

      <Card className="shadow-soft overflow-hidden">
        <div className="bg-gradient-primary h-24" />
        <CardContent className="pt-0 pb-6">
          <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-12">
            <div className="h-24 w-24 rounded-2xl bg-card border-4 border-card shadow-medium grid place-items-center text-2xl font-display font-bold text-primary">
              {patient.prenom[0]}{patient.nom[0]}
            </div>
            <div className="flex-1 md:pb-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-display text-2xl font-bold">{patient.nom} {patient.prenom}</h2>
                <StatusBadge variant={patient.statut === "Actif" ? "success" : patient.statut === "En cours" ? "warning" : "muted"}>{patient.statut}</StatusBadge>
                {patient.pec && <StatusBadge variant="primary">PEC · {patient.organisme}</StatusBadge>}
              </div>
              <div className="text-sm text-muted-foreground mt-1 font-mono">{patient.ref}</div>
            </div>
            <div className="flex gap-2 md:pb-2">
              <Button variant="outline" onClick={() => nav("/soins?nouveau=1")}><Plus className="h-4 w-4 mr-2" />Ajouter acte</Button>
              <Button><CreditCard className="h-4 w-4 mr-2" />Paiement</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="infos" className="space-y-4">
        <TabsList className="bg-muted/60 p-1 h-auto flex-wrap">
          <TabsTrigger value="infos">Informations</TabsTrigger>
          <TabsTrigger value="soins">Historique soins</TabsTrigger>
          <TabsTrigger value="odf">Historique ODF</TabsTrigger>
          <TabsTrigger value="paiements">Paiements</TabsTrigger>
          <TabsTrigger value="creances">Créances</TabsTrigger>
          <TabsTrigger value="images">Images</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="infos" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="shadow-soft md:col-span-2">
              <CardHeader><CardTitle className="text-base">Informations générales</CardTitle></CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <InfoRow icon={IdCard} label="Référence" value={patient.ref} />
                <InfoRow icon={Cake} label="Date de naissance" value={patient.dateNaissance ? formatDate(patient.dateNaissance) : "—"} />
                <InfoRow icon={Phone} label="Téléphone" value={patient.telephone} />
                <InfoRow icon={Mail} label="Email" value={patient.email} />
                <InfoRow icon={MapPin} label="Adresse" value={patient.adresse ?? "—"} />
                <InfoRow icon={Stethoscope} label="Médecin référent" value={patient.medecin} />
              </CardContent>
            </Card>
            <Card className="shadow-soft">
              <CardHeader><CardTitle className="text-base">Solde</CardTitle></CardHeader>
              <CardContent>
                <div className={`text-3xl font-display font-bold ${patient.solde > 0 ? "text-destructive" : "text-success"}`}>{formatCurrency(patient.solde)}</div>
                <p className="text-sm text-muted-foreground mt-1">{patient.solde > 0 ? "Créance restante" : "Compte soldé"}</p>
                <Button className="w-full mt-4" variant={patient.solde > 0 ? "default" : "outline"}>
                  <CreditCard className="h-4 w-4 mr-2" />Enregistrer un paiement
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="soins">
          <Card className="shadow-soft overflow-hidden">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Historique des soins</CardTitle>
              <Button size="sm"><Plus className="h-4 w-4 mr-2" />Nouvel acte</Button>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>Date</th><th>Dent</th><th>Acte</th><th>Médecin</th><th>Facture</th><th className="text-right">Montant</th><th>Paiement</th></tr></thead>
                <tbody>
                  {patientSoins.map(s => (
                    <tr key={s.id}>
                      <td>{formatDate(s.date)}</td>
                      <td><span className="font-mono bg-muted px-2 py-0.5 rounded">{s.dent}</span></td>
                      <td className="font-medium">{s.acte}</td>
                      <td className="text-muted-foreground">{s.medecin}</td>
                      <td className="font-mono text-xs text-primary">{s.factureRef}</td>
                      <td className="text-right font-medium">{formatCurrency(s.montant)}</td>
                      <td><StatusBadge variant={s.statutPaiement === "Payé" ? "success" : s.statutPaiement === "Partiel" ? "warning" : "destructive"}>{s.statutPaiement}</StatusBadge></td>
                    </tr>
                  ))}
                  {patientSoins.length === 0 && <tr><td colSpan={7} className="text-center py-8 text-muted-foreground">Aucun acte enregistré</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="odf">
          <Card className="shadow-soft overflow-hidden">
            <CardHeader><CardTitle className="text-base">Historique ODF</CardTitle></CardHeader>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>Semestre</th><th>Période</th><th className="text-right">Total</th><th className="text-right">Payé</th><th className="text-right">Solde</th><th>Statut</th></tr></thead>
                <tbody>
                  {patientOdf.map(o => (
                    <tr key={o.id}>
                      <td className="font-medium">{o.semestre}</td>
                      <td className="text-muted-foreground">{formatDate(o.dateDebut)} → {formatDate(o.dateFin)}</td>
                      <td className="text-right">{formatCurrency(o.montantTotal)}</td>
                      <td className="text-right text-success">{formatCurrency(o.montantPaye)}</td>
                      <td className="text-right text-destructive">{formatCurrency(o.solde)}</td>
                      <td><StatusBadge variant={o.statut === "Terminé" ? "success" : o.statut === "En cours" ? "warning" : "muted"}>{o.statut}</StatusBadge></td>
                    </tr>
                  ))}
                  {patientOdf.length === 0 && <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">Aucun suivi ODF</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="paiements">
          <Card className="shadow-soft p-8 text-center text-muted-foreground">
            <Receipt className="h-10 w-10 mx-auto mb-2 opacity-50" />
            Historique des paiements à venir
          </Card>
        </TabsContent>
        <TabsContent value="creances">
          <Card className="shadow-soft p-8 text-center text-muted-foreground">
            <AlertCircle className="h-10 w-10 mx-auto mb-2 opacity-50" />
            Aucune créance en retard
          </Card>
        </TabsContent>
        <TabsContent value="images">
          <Card className="shadow-soft p-8 text-center text-muted-foreground">
            <ImageIcon className="h-10 w-10 mx-auto mb-2 opacity-50" />
            Voir la galerie complète dans le module Imagerie
          </Card>
        </TabsContent>
        <TabsContent value="documents">
          <Card className="shadow-soft p-8 text-center text-muted-foreground">
            <FileText className="h-10 w-10 mx-auto mb-2 opacity-50" />
            Aucun document
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-9 w-9 rounded-lg bg-muted grid place-items-center text-muted-foreground shrink-0"><Icon className="h-4 w-4" /></div>
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate">{value}</div>
      </div>
    </div>
  );
}

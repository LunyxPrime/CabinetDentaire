import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { ChevronLeft, ChevronRight, Download, Printer, Plus, FileSpreadsheet } from "lucide-react";
import { registreEntries as initial, medecins, patients, formatCurrency, formatDate, type RegistreEntry } from "@/data/mock";
import { toast } from "sonner";

export default function Registre() {
  const [entries, setEntries] = useState<RegistreEntry[]>(initial);
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [filterMed, setFilterMed] = useState("all");
  const [openAdd, setOpenAdd] = useState(false);

  const filtered = useMemo(() => entries.filter(e => filterMed === "all" || e.medecin === filterMed), [entries, filterMed]);

  const totals = useMemo(() => filtered.reduce((acc, e) => ({
    nb: acc.nb + 1, du: acc.du + e.montantDu, paye: acc.paye + e.montantPaye, reste: acc.reste + e.reste,
  }), { nb: 0, du: 0, paye: 0, reste: 0 }), [filtered]);

  const monthLabel = new Date(year, month).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const changeMonth = (delta: number) => {
    const d = new Date(year, month + delta);
    setMonth(d.getMonth()); setYear(d.getFullYear());
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const due = Number(fd.get("du") || 0);
    const paid = Number(fd.get("paye") || 0);
    const newEntry: RegistreEntry = {
      id: `rg${Date.now()}`,
      patientRef: "P-2025-XXX",
      nom: fd.get("patient") as string,
      datePassage: fd.get("date") as string,
      acte: fd.get("acte") as string,
      medecin: fd.get("medecin") as string,
      montantDu: due, montantPaye: paid, reste: due - paid,
      statut: paid >= due ? "Payé" : paid > 0 ? "Partiel" : "Impayé",
    };
    setEntries(prev => [newEntry, ...prev]);
    setOpenAdd(false);
    toast.success("Entrée ajoutée au registre");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Registre mensuel"
        description="Suivi automatique des passages patients"
        actions={
          <>
            <Button variant="outline" size="sm"><FileSpreadsheet className="h-4 w-4 mr-2" />Excel</Button>
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />PDF</Button>
            <Button variant="outline" size="sm"><Printer className="h-4 w-4 mr-2" />Imprimer</Button>
            <Button onClick={() => setOpenAdd(true)}><Plus className="h-4 w-4 mr-2" />Ajouter au registre</Button>
          </>
        }
      />

      <Card className="p-4 shadow-soft flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex items-center gap-2">
          <Button size="icon" variant="outline" onClick={() => changeMonth(-1)}><ChevronLeft className="h-4 w-4" /></Button>
          <div className="font-semibold capitalize min-w-[180px] text-center">{monthLabel}</div>
          <Button size="icon" variant="outline" onClick={() => changeMonth(1)}><ChevronRight className="h-4 w-4" /></Button>
        </div>
        <Select value={filterMed} onValueChange={setFilterMed}>
          <SelectTrigger className="md:w-72"><SelectValue placeholder="Médecin" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les médecins</SelectItem>
            {medecins.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Recap label="Total patients" value={totals.nb.toString()} />
        <Recap label="Total dû" value={formatCurrency(totals.du)} />
        <Recap label="Total encaissé" value={formatCurrency(totals.paye)} accent="success" />
        <Recap label="Total restant" value={formatCurrency(totals.reste)} accent="destructive" />
      </div>

      <Card className="shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr>
              <th>Référence</th><th>Patient</th><th>Date passage</th><th>Acte</th><th>Médecin</th>
              <th className="text-right">Dû</th><th className="text-right">Payé</th><th className="text-right">Reste</th><th>Statut</th>
            </tr></thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td className="font-mono text-xs text-muted-foreground">{e.patientRef}</td>
                  <td className="font-medium">{e.nom}</td>
                  <td>{formatDate(e.datePassage)}</td>
                  <td>{e.acte}</td>
                  <td className="text-muted-foreground">{e.medecin}</td>
                  <td className="text-right">{formatCurrency(e.montantDu)}</td>
                  <td className="text-right text-success">{formatCurrency(e.montantPaye)}</td>
                  <td className={`text-right font-semibold ${e.reste > 0 ? "text-destructive" : "text-success"}`}>{formatCurrency(e.reste)}</td>
                  <td><StatusBadge variant={e.statut === "Payé" ? "success" : e.statut === "Partiel" ? "warning" : "destructive"}>{e.statut}</StatusBadge></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-muted/60 font-semibold">
                <td colSpan={5} className="px-4 py-3">Totaux</td>
                <td className="text-right px-4 py-3">{formatCurrency(totals.du)}</td>
                <td className="text-right px-4 py-3 text-success">{formatCurrency(totals.paye)}</td>
                <td className="text-right px-4 py-3 text-destructive">{formatCurrency(totals.reste)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>Ajouter au registre</DialogTitle></DialogHeader>
          <form onSubmit={handleAdd} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label>Patient *</Label>
              <Select name="patient" required>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{patients.map(p => <SelectItem key={p.id} value={`${p.nom} ${p.prenom}`}>{p.nom} {p.prenom}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Date *</Label><Input name="date" type="date" required /></div>
            <div className="space-y-2"><Label>Acte *</Label><Input name="acte" required placeholder="Ex: Détartrage" /></div>
            <div className="space-y-2 md:col-span-2">
              <Label>Médecin *</Label>
              <Select name="medecin" required>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{medecins.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Montant dû *</Label><Input name="du" type="number" required /></div>
            <div className="space-y-2"><Label>Montant payé</Label><Input name="paye" type="number" defaultValue={0} /></div>
            <DialogFooter className="md:col-span-2">
              <Button type="button" variant="outline" onClick={() => setOpenAdd(false)}>Annuler</Button>
              <Button type="submit">Enregistrer</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Recap({ label, value, accent }: { label: string; value: string; accent?: "success" | "destructive" }) {
  const c = accent === "success" ? "text-success" : accent === "destructive" ? "text-destructive" : "text-foreground";
  return <Card className="shadow-soft p-5"><div className="text-sm text-muted-foreground">{label}</div><div className={`text-2xl font-display font-bold mt-1 ${c}`}>{value}</div></Card>;
}

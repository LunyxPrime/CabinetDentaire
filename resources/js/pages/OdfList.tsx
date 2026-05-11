import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Plus, Eye, Download } from "lucide-react";
import { odfPatients as initialOdf, formatCurrency, formatDate, patients, OdfPatient } from "@/data/mock";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

export default function OdfList() {
  const nav = useNavigate();
  const [list, setList] = useState<OdfPatient[]>(initialOdf);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    patientId: patients[0].id,
    semestre: "S1 2025",
    dateDebut: "",
    dateFin: "",
    montantTotal: "",
    statut: "En cours" as OdfPatient["statut"],
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = patients.find(x => x.id === form.patientId);
    if (!p || !form.dateDebut || !form.dateFin || !form.montantTotal) {
      toast({ title: "Champs manquants", description: "Veuillez remplir tous les champs obligatoires.", variant: "destructive" });
      return;
    }
    const total = Number(form.montantTotal);
    const newOdf: OdfPatient = {
      id: `o${Date.now()}`,
      patientRef: p.ref,
      nom: `${p.nom} ${p.prenom}`,
      semestre: form.semestre,
      dateDebut: form.dateDebut,
      dateFin: form.dateFin,
      montantTotal: total,
      montantPaye: 0,
      solde: total,
      statut: form.statut,
    };
    setList([newOdf, ...list]);
    setOpen(false);
    setForm({ ...form, dateDebut: "", dateFin: "", montantTotal: "" });
    toast({ title: "Dossier ODF créé", description: `${newOdf.nom} — ${newOdf.semestre}` });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orthodontie (ODF)"
        description="Suivi semestriel des traitements orthodontiques"
        actions={
          <>
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Exporter</Button>
            <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4 mr-2" />Nouveau dossier ODF</Button>
          </>
        }
      />

      <Card className="shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr>
              <th>Réf patient</th><th>Patient</th><th>Semestre</th><th>Date début</th><th>Date fin</th>
              <th className="text-right">Montant total</th><th className="text-right">Payé</th><th className="text-right">Solde</th><th>Statut</th><th></th>
            </tr></thead>
            <tbody>
              {list.map(o => (
                <tr key={o.id}>
                  <td className="font-mono text-xs text-muted-foreground">{o.patientRef}</td>
                  <td className="font-medium">{o.nom}</td>
                  <td><StatusBadge variant="primary">{o.semestre}</StatusBadge></td>
                  <td>{formatDate(o.dateDebut)}</td>
                  <td>{formatDate(o.dateFin)}</td>
                  <td className="text-right">{formatCurrency(o.montantTotal)}</td>
                  <td className="text-right text-success">{formatCurrency(o.montantPaye)}</td>
                  <td className={`text-right font-semibold ${o.solde > 0 ? "text-destructive" : "text-success"}`}>{formatCurrency(o.solde)}</td>
                  <td><StatusBadge variant={o.statut === "Terminé" ? "success" : o.statut === "En cours" ? "warning" : "muted"}>{o.statut}</StatusBadge></td>
                  <td className="text-right">
                    <Button size="sm" variant="outline" onClick={() => nav(`/odf/${o.id}`)}><Eye className="h-4 w-4 mr-1" />Détail</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Nouveau dossier ODF</DialogTitle>
            <DialogDescription>Créer un nouveau dossier d'orthodontie pour un patient.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label>Patient *</Label>
              <Select value={form.patientId} onValueChange={(v) => setForm({ ...form, patientId: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.ref} — {p.nom} {p.prenom}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Semestre *</Label>
                <Select value={form.semestre} onValueChange={(v) => setForm({ ...form, semestre: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["S1 2025", "S2 2025", "S1 2026", "S2 2026"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Statut</Label>
                <Select value={form.statut} onValueChange={(v) => setForm({ ...form, statut: v as OdfPatient["statut"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["En cours", "Terminé", "Suspendu"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Date début *</Label>
                <Input type="date" value={form.dateDebut} onChange={(e) => setForm({ ...form, dateDebut: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Date fin *</Label>
                <Input type="date" value={form.dateFin} onChange={(e) => setForm({ ...form, dateFin: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Montant total (DA) *</Label>
              <Input type="number" min="0" placeholder="60000" value={form.montantTotal} onChange={(e) => setForm({ ...form, montantTotal: e.target.value })} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
              <Button type="submit">Créer le dossier</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

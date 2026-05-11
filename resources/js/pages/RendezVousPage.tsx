import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Plus, Eye, Pencil, Trash2, CalendarDays } from "lucide-react";
import { rendezVous as initial, medecins, patients, formatDate, type RendezVous } from "@/data/mock";
import { toast } from "sonner";

export default function RendezVousPage() {
  const [rdvs, setRdvs] = useState<RendezVous[]>(initial);
  const [filterDate, setFilterDate] = useState("");
  const [filterMed, setFilterMed] = useState("all");
  const [filterStatut, setFilterStatut] = useState("all");
  const [openNew, setOpenNew] = useState(false);
  const [view, setView] = useState<RendezVous | null>(null);
  const [toDelete, setToDelete] = useState<string | null>(null);

  const filtered = useMemo(() => rdvs
    .filter(r => !filterDate || r.date === filterDate)
    .filter(r => filterMed === "all" || r.medecin === filterMed)
    .filter(r => filterStatut === "all" || r.statut === filterStatut)
    .sort((a, b) => `${b.date} ${b.heure}`.localeCompare(`${a.date} ${a.heure}`)),
    [rdvs, filterDate, filterMed, filterStatut]);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newRdv: RendezVous = {
      id: `r${Date.now()}`,
      date: fd.get("date") as string,
      heure: fd.get("heure") as string,
      patient: fd.get("patient") as string,
      medecin: fd.get("medecin") as string,
      motif: fd.get("motif") as string,
      observation: fd.get("observation") as string,
      statut: fd.get("statut") as RendezVous["statut"],
    };
    setRdvs(prev => [newRdv, ...prev]);
    setOpenNew(false);
    toast.success("Rendez-vous créé");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rendez-vous"
        description={`${filtered.length} rendez-vous`}
        actions={<Button onClick={() => setOpenNew(true)}><Plus className="h-4 w-4 mr-2" />Nouveau rendez-vous</Button>}
      />

      <Card className="p-4 shadow-soft grid gap-3 md:grid-cols-4">
        <div className="space-y-1.5">
          <Label className="text-xs">Date</Label>
          <Input type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Médecin</Label>
          <Select value={filterMed} onValueChange={setFilterMed}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">Tous</SelectItem>{medecins.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Statut</Label>
          <Select value={filterStatut} onValueChange={setFilterStatut}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous</SelectItem>
              <SelectItem value="Confirmé">Confirmé</SelectItem>
              <SelectItem value="En attente">En attente</SelectItem>
              <SelectItem value="Annulé">Annulé</SelectItem>
              <SelectItem value="Terminé">Terminé</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end">
          <Button variant="outline" className="w-full" onClick={() => { setFilterDate(""); setFilterMed("all"); setFilterStatut("all"); }}>
            Réinitialiser
          </Button>
        </div>
      </Card>

      <Card className="shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Date</th><th>Heure</th><th>Patient</th><th>Médecin</th><th>Motif</th><th>Statut</th><th className="text-right">Actions</th></tr></thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td className="whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-primary" />
                      <span>{formatDate(r.date)}</span>
                    </div>
                  </td>
                  <td className="font-mono">{r.heure}</td>
                  <td className="font-medium">{r.patient}</td>
                  <td className="text-muted-foreground">{r.medecin}</td>
                  <td>{r.motif}</td>
                  <td>
                    <StatusBadge variant={r.statut === "Confirmé" ? "success" : r.statut === "En attente" ? "warning" : r.statut === "Terminé" ? "primary" : "destructive"}>
                      {r.statut}
                    </StatusBadge>
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setView(r)}><Eye className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8"><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => setToDelete(r.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="text-center py-12 text-muted-foreground">Aucun rendez-vous</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={openNew} onOpenChange={setOpenNew}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>Nouveau rendez-vous</DialogTitle></DialogHeader>
          <form onSubmit={handleAdd} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label>Date *</Label><Input name="date" type="date" required /></div>
            <div className="space-y-2"><Label>Heure *</Label><Input name="heure" type="time" required /></div>
            <div className="space-y-2 md:col-span-2">
              <Label>Patient *</Label>
              <Select name="patient" required>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{patients.map(p => <SelectItem key={p.id} value={`${p.nom} ${p.prenom}`}>{p.nom} {p.prenom}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Médecin *</Label>
              <Select name="medecin" required>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{medecins.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2"><Label>Motif *</Label><Input name="motif" required placeholder="Ex: Contrôle, détartrage..." /></div>
            <div className="space-y-2">
              <Label>Statut</Label>
              <Select name="statut" defaultValue="Confirmé">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Confirmé">Confirmé</SelectItem>
                  <SelectItem value="En attente">En attente</SelectItem>
                  <SelectItem value="Annulé">Annulé</SelectItem>
                  <SelectItem value="Terminé">Terminé</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2"><Label>Observation</Label><Textarea name="observation" rows={3} /></div>
            <DialogFooter className="md:col-span-2">
              <Button type="button" variant="outline" onClick={() => setOpenNew(false)}>Annuler</Button>
              <Button type="submit">Créer le rendez-vous</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!view} onOpenChange={(o) => !o && setView(null)}>
        <DialogContent>
          {view && (
            <>
              <DialogHeader><DialogTitle>Rendez-vous</DialogTitle></DialogHeader>
              <div className="space-y-2 text-sm">
                <Row label="Date" value={formatDate(view.date)} />
                <Row label="Heure" value={view.heure} />
                <Row label="Patient" value={view.patient} />
                <Row label="Médecin" value={view.medecin} />
                <Row label="Motif" value={view.motif} />
                <Row label="Statut" value={view.statut} />
                {view.observation && <Row label="Observation" value={view.observation} />}
              </div>
              <DialogFooter><Button variant="outline" onClick={() => setView(null)}>Fermer</Button></DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}
        title="Supprimer ce rendez-vous ?"
        description="Cette action est définitive."
        onConfirm={() => { setRdvs(prev => prev.filter(x => x.id !== toDelete)); toast.success("Rendez-vous supprimé"); setToDelete(null); }}
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-4"><span className="text-muted-foreground">{label}</span><span className="font-medium text-right">{value}</span></div>;
}

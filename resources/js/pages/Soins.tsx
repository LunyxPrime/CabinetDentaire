import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Plus, Eye, Pencil, Trash2, Receipt, Search } from "lucide-react";
import { soins as initialSoins, patients, medecins, actes, formatCurrency, formatDate, type Soin } from "@/data/mock";
import { toast } from "sonner";

export default function Soins() {
  const [soins, setSoins] = useState(initialSoins);
  const [search, setSearch] = useState("");
  const [openNew, setOpenNew] = useState(false);
  const [viewSoin, setViewSoin] = useState<Soin | null>(null);
  const [toDelete, setToDelete] = useState<string | null>(null);

  const filtered = useMemo(() => soins.filter(s => {
    const q = search.toLowerCase();
    return !q || `${s.patientNom} ${s.acte} ${s.factureRef} ${s.dent}`.toLowerCase().includes(q);
  }), [soins, search]);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newSoin: Soin = {
      id: `s${Date.now()}`,
      date: fd.get("date") as string,
      patientRef: "P-2025-001",
      patientNom: fd.get("patient") as string,
      dent: fd.get("dent") as string,
      acte: fd.get("acte") as string,
      sousActe: fd.get("description") as string,
      prochainActe: fd.get("prochainActe") as string,
      prochainRdv: fd.get("rdv") as string,
      medecin: "Dr. Amine Bensalem",
      remarque: fd.get("remarque") as string,
      factureRef: `F-2025-${Math.floor(Math.random() * 900) + 100}`,
      statutPaiement: "Impayé",
      montant: 5000,
    };
    setSoins(prev => [newSoin, ...prev]);
    setOpenNew(false);
    toast.success(`Acte ajouté · facture ${newSoin.factureRef} générée automatiquement`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Soins & actes"
        description="Chaque acte génère automatiquement une facture par dent"
        actions={<Button onClick={() => setOpenNew(true)}><Plus className="h-4 w-4 mr-2" />Ajouter un acte</Button>}
      />

      <Card className="p-4 shadow-soft">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher un acte, patient, facture…" value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
      </Card>

      <Card className="shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr>
              <th>Date</th><th>Patient</th><th>Dent</th><th>Acte</th><th>Sous-acte</th>
              <th>Prochain acte</th><th>Prochain RDV</th><th>Médecin</th>
              <th>Facture</th><th>Paiement</th><th className="text-right">Actions</th>
            </tr></thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td className="text-muted-foreground whitespace-nowrap">{formatDate(s.date)}</td>
                  <td className="font-medium">{s.patientNom}</td>
                  <td><span className="font-mono bg-primary-soft text-primary px-2 py-0.5 rounded text-xs">{s.dent}</span></td>
                  <td className="font-medium">{s.acte}</td>
                  <td className="text-muted-foreground">{s.sousActe ?? "—"}</td>
                  <td className="text-muted-foreground">{s.prochainActe ?? "—"}</td>
                  <td className="text-muted-foreground">{s.prochainRdv ? formatDate(s.prochainRdv) : "—"}</td>
                  <td className="text-muted-foreground text-xs">{s.medecin}</td>
                  <td className="font-mono text-xs text-primary">{s.factureRef}</td>
                  <td><StatusBadge variant={s.statutPaiement === "Payé" ? "success" : s.statutPaiement === "Partiel" ? "warning" : "destructive"}>{s.statutPaiement}</StatusBadge></td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setViewSoin(s)}><Eye className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8"><Pencil className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => setToDelete(s.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Popup ajout d'acte */}
      <Dialog open={openNew} onOpenChange={setOpenNew}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ajouter un acte</DialogTitle>
            <DialogDescription>Une facture sera générée automatiquement par dent traitée.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label>Date *</Label><Input name="date" type="date" required defaultValue={new Date().toISOString().slice(0,10)} /></div>
            <div className="space-y-2">
              <Label>Patient *</Label>
              <Select name="patient" required>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{patients.map(p => <SelectItem key={p.id} value={`${p.nom} ${p.prenom}`}>{p.nom} {p.prenom}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Dent (numérotation FDI) *</Label><Input name="dent" placeholder="Ex: 16" required /></div>
            <div className="space-y-2">
              <Label>Acte *</Label>
              <Select name="acte" required>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{actes.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2"><Label>Description / sous-acte</Label><Input name="description" placeholder="Précisions techniques" /></div>
            <div className="space-y-2"><Label>Prochain acte</Label><Input name="prochainActe" placeholder="Ex: Pose couronne" /></div>
            <div className="space-y-2"><Label>Prochain rendez-vous</Label><Input name="rdv" type="date" /></div>
            <div className="space-y-2 md:col-span-2"><Label>Remarque</Label><Textarea name="remarque" rows={3} placeholder="Notes complémentaires" /></div>
            <DialogFooter className="md:col-span-2">
              <Button type="button" variant="outline" onClick={() => setOpenNew(false)}>Annuler</Button>
              <Button type="submit"><Receipt className="h-4 w-4 mr-2" />Enregistrer & générer facture</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Détail acte / facture */}
      <Dialog open={!!viewSoin} onOpenChange={(o) => !o && setViewSoin(null)}>
        <DialogContent className="max-w-lg">
          {viewSoin && (
            <>
              <DialogHeader>
                <DialogTitle>Détail de l'acte</DialogTitle>
                <DialogDescription>Facture <span className="font-mono text-primary">{viewSoin.factureRef}</span></DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <Row label="Patient" value={viewSoin.patientNom} />
                <Row label="Date" value={formatDate(viewSoin.date)} />
                <Row label="Dent" value={viewSoin.dent} />
                <Row label="Acte" value={viewSoin.acte} />
                <Row label="Médecin" value={viewSoin.medecin} />
                <div className="border-t pt-3 mt-3">
                  <div className="font-semibold mb-2">Lignes de facture</div>
                  <div className="bg-muted/40 rounded-lg p-3 flex justify-between">
                    <span>{viewSoin.acte} — Dent {viewSoin.dent}</span>
                    <span className="font-medium">{formatCurrency(viewSoin.montant)}</span>
                  </div>
                  <div className="flex justify-between mt-3 pt-3 border-t font-semibold text-base">
                    <span>Total</span><span className="text-primary">{formatCurrency(viewSoin.montant)}</span>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewSoin(null)}>Fermer</Button>
                <Button>Voir la facture</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}
        title="Supprimer cet acte ?"
        description="La facture associée sera également annulée."
        onConfirm={() => { setSoins(prev => prev.filter(x => x.id !== toDelete)); toast.success("Acte supprimé"); setToDelete(null); }}
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

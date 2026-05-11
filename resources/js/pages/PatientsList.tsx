import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/StatusBadge";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Plus, Search, MoreHorizontal, Eye, Pencil, Trash2, History, CreditCard, Download, Printer } from "lucide-react";
import { patients as initialPatients, medecins, organismes, formatCurrency } from "@/data/mock";
import { toast } from "sonner";

export default function PatientsList() {
  const nav = useNavigate();
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState("");
  const [filterMed, setFilterMed] = useState("all");
  const [filterPec, setFilterPec] = useState("all");
  const [filterOrg, setFilterOrg] = useState("all");
  const [filterSolde, setFilterSolde] = useState("all");
  const [toDelete, setToDelete] = useState<string | null>(null);

  const filtered = useMemo(() => patients.filter(p => {
    const s = search.toLowerCase();
    if (s && !`${p.nom} ${p.prenom} ${p.ref} ${p.telephone} ${p.email}`.toLowerCase().includes(s)) return false;
    if (filterMed !== "all" && p.medecin !== filterMed) return false;
    if (filterPec === "oui" && !p.pec) return false;
    if (filterPec === "non" && p.pec) return false;
    if (filterOrg !== "all" && p.organisme !== filterOrg) return false;
    if (filterSolde === "positif" && p.solde <= 0) return false;
    if (filterSolde === "zero" && p.solde !== 0) return false;
    return true;
  }), [patients, search, filterMed, filterPec, filterOrg, filterSolde]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        description={`${filtered.length} patient${filtered.length > 1 ? "s" : ""} affiché${filtered.length > 1 ? "s" : ""}`}
        actions={
          <>
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" />Exporter</Button>
            <Button variant="outline" size="sm"><Printer className="h-4 w-4 mr-2" />Imprimer</Button>
            <Button onClick={() => nav("/patients/nouveau")}><Plus className="h-4 w-4 mr-2" />Nouveau patient</Button>
          </>
        }
      />

      <Card className="p-4 shadow-soft">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher (nom, réf, téléphone…)" value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Select value={filterMed} onValueChange={setFilterMed}>
            <SelectTrigger><SelectValue placeholder="Médecin" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les médecins</SelectItem>
              {medecins.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterPec} onValueChange={setFilterPec}>
            <SelectTrigger><SelectValue placeholder="PEC" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">PEC : tous</SelectItem>
              <SelectItem value="oui">Avec PEC</SelectItem>
              <SelectItem value="non">Sans PEC</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterOrg} onValueChange={setFilterOrg}>
            <SelectTrigger><SelectValue placeholder="Organisme" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous organismes</SelectItem>
              {organismes.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterSolde} onValueChange={setFilterSolde}>
            <SelectTrigger><SelectValue placeholder="Solde" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous soldes</SelectItem>
              <SelectItem value="positif">Avec créance</SelectItem>
              <SelectItem value="zero">Soldé</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card className="shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Référence</th><th>Patient</th><th>Téléphone</th><th>Email</th>
                <th>Médecin</th><th>PEC</th><th>Organisme</th>
                <th className="text-right">Solde</th><th>Statut</th><th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td className="font-mono text-xs text-muted-foreground">{p.ref}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary-soft text-primary grid place-items-center text-xs font-semibold">
                        {p.prenom[0]}{p.nom[0]}
                      </div>
                      <div>
                        <div className="font-medium">{p.nom} {p.prenom}</div>
                        {p.sexe && <div className="text-xs text-muted-foreground">{p.sexe === "M" ? "Homme" : "Femme"}</div>}
                      </div>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{p.telephone}</td>
                  <td className="text-muted-foreground">{p.email}</td>
                  <td>{p.medecin}</td>
                  <td>{p.pec ? <StatusBadge variant="primary">PEC</StatusBadge> : <span className="text-muted-foreground text-xs">—</span>}</td>
                  <td className="text-muted-foreground">{p.organisme ?? "—"}</td>
                  <td className={`text-right font-semibold ${p.solde > 0 ? "text-destructive" : "text-success"}`}>{formatCurrency(p.solde)}</td>
                  <td>
                    <StatusBadge variant={p.statut === "Actif" ? "success" : p.statut === "En cours" ? "warning" : "muted"}>
                      {p.statut}
                    </StatusBadge>
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => nav(`/patients/${p.id}`)} aria-label="Voir"><Eye className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => nav(`/patients/${p.id}?edit=1`)} aria-label="Modifier"><Pencil className="h-4 w-4" /></Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => nav(`/patients/${p.id}?tab=historique`)}>
                            <History className="h-4 w-4 mr-2" />Historique
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.success("Paiement enregistré")}>
                            <CreditCard className="h-4 w-4 mr-2" />Paiement
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={() => setToDelete(p.id)}>
                            <Trash2 className="h-4 w-4 mr-2" />Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="text-center py-12 text-muted-foreground">Aucun patient ne correspond aux filtres.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmDialog
        open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}
        title="Supprimer ce patient ?"
        description="Toutes les données associées (soins, factures, paiements) seront supprimées définitivement."
        confirmLabel="Supprimer"
        onConfirm={() => {
          setPatients(prev => prev.filter(x => x.id !== toDelete));
          toast.success("Patient supprimé");
          setToDelete(null);
        }}
      />
    </div>
  );
}

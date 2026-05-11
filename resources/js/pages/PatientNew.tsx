import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { medecins, organismes } from "@/data/mock";
import { toast } from "sonner";
import { Save, X, Upload } from "lucide-react";

export default function PatientNew() {
  const nav = useNavigate();
  const [pec, setPec] = useState(false);

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader
        title="Nouveau patient"
        description="Créer un dossier patient complet"
      />

      <form
        onSubmit={(e) => { e.preventDefault(); toast.success("Patient enregistré avec succès"); nav("/patients"); }}
        className="space-y-6"
      >
        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Informations personnelles</CardTitle></CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2"><Label>Nom *</Label><Input required placeholder="Bencheikh" /></div>
            <div className="space-y-2"><Label>Prénom *</Label><Input required placeholder="Karim" /></div>
            <div className="space-y-2"><Label>Date de naissance</Label><Input type="date" /></div>
            <div className="space-y-2">
              <Label>Sexe</Label>
              <Select><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent><SelectItem value="M">Homme</SelectItem><SelectItem value="F">Femme</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Téléphone *</Label><Input required placeholder="+213 555 ..." /></div>
            <div className="space-y-2"><Label>Email</Label><Input type="email" placeholder="patient@mail.dz" /></div>
            <div className="space-y-2 md:col-span-2"><Label>Adresse</Label><Input placeholder="Rue, ville, wilaya" /></div>
            <div className="space-y-2 md:col-span-2">
              <Label>Médecin référent</Label>
              <Select><SelectTrigger><SelectValue placeholder="Sélectionner un médecin" /></SelectTrigger>
                <SelectContent>{medecins.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Prise en charge (PEC)</CardTitle>
              <div className="flex items-center gap-2">
                <Label htmlFor="pec" className="text-sm text-muted-foreground">Activer</Label>
                <Switch id="pec" checked={pec} onCheckedChange={setPec} />
              </div>
            </div>
          </CardHeader>
          {pec && (
            <CardContent className="grid gap-4 md:grid-cols-2 animate-fade-in">
              <div className="space-y-2">
                <Label>Organisme *</Label>
                <Select><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                  <SelectContent>{organismes.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>Numéro PEC *</Label><Input placeholder="PEC-XXXXX" /></div>
              <div className="space-y-2 md:col-span-2"><Label>Date de validité</Label><Input type="date" /></div>
            </CardContent>
          )}
        </Card>

        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Imagerie & documents</CardTitle></CardHeader>
          <CardContent>
            <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-xl p-8 cursor-pointer hover:bg-muted/40 transition-colors">
              <Upload className="h-8 w-8 text-muted-foreground" />
              <div className="text-sm font-medium">Déposer des fichiers ou cliquer pour parcourir</div>
              <div className="text-xs text-muted-foreground">Radios, photos, documents (PDF, JPG, PNG)</div>
              <input type="file" multiple className="hidden" />
            </label>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Observations cliniques</CardTitle></CardHeader>
          <CardContent>
            <Textarea rows={5} placeholder="Antécédents, allergies, traitements en cours, remarques générales..." />
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-2 sticky bottom-0 bg-background/80 backdrop-blur py-3 -mx-6 px-6 border-t border-border">
          <Button type="button" variant="outline" onClick={() => nav("/patients")}><X className="h-4 w-4 mr-2" />Annuler</Button>
          <Button type="submit"><Save className="h-4 w-4 mr-2" />Enregistrer</Button>
        </div>
      </form>
    </div>
  );
}

import { useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Download, X, ImageIcon } from "lucide-react";
import { patients } from "@/data/mock";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const categories = ["Tous", "Radios", "Photos", "Scanner"];

interface ImageItem {
  id: string;
  type: string;
  date: string;
  category: string;
  url?: string;
  name?: string;
}

const initialImages: ImageItem[] = Array.from({ length: 9 }).map((_, i) => ({
  id: `seed-${i}`,
  type: ["Radio panoramique", "Photo intra-buccale", "CBCT", "Rétroalvéolaire"][i % 4],
  date: `2025-0${(i % 5) + 1}-1${i}`,
  category: ["Radios", "Photos", "Scanner"][i % 3],
}));

export default function Imagerie() {
  const [patient, setPatient] = useState(patients[0].id);
  const [cat, setCat] = useState("Tous");
  const [images, setImages] = useState<ImageItem[]>(initialImages);
  const [open, setOpen] = useState(false);
  const [uploadCategory, setUploadCategory] = useState("Radios");
  const [uploadType, setUploadType] = useState("Radio panoramique");
  const [pending, setPending] = useState<{ file: File; preview: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = cat === "Tous" ? images : images.filter(i => i.category === cat);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files).map(f => ({ file: f, preview: URL.createObjectURL(f) }));
    setPending(prev => [...prev, ...arr]);
  };

  const handleSave = () => {
    if (pending.length === 0) {
      toast({ title: "Aucun fichier", description: "Veuillez sélectionner au moins une image.", variant: "destructive" });
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const newOnes: ImageItem[] = pending.map((p, i) => ({
      id: `up-${Date.now()}-${i}`,
      type: uploadType,
      date: today,
      category: uploadCategory,
      url: p.preview,
      name: p.file.name,
    }));
    setImages([...newOnes, ...images]);
    toast({ title: "Importation réussie", description: `${newOnes.length} fichier(s) ajouté(s).` });
    setPending([]);
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Imagerie dentaire"
        description="Galerie complète par patient"
        actions={<Button onClick={() => setOpen(true)}><Upload className="h-4 w-4 mr-2" />Importer</Button>}
      />

      <Card className="p-4 shadow-soft flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <Select value={patient} onValueChange={setPatient}>
          <SelectTrigger className="md:w-80"><SelectValue /></SelectTrigger>
          <SelectContent>
            {patients.map(p => <SelectItem key={p.id} value={p.id}>{p.ref} — {p.nom} {p.prenom}</SelectItem>)}
          </SelectContent>
        </Select>
        <Tabs value={cat} onValueChange={setCat}>
          <TabsList className="bg-muted/60">{categories.map(c => <TabsTrigger key={c} value={c}>{c}</TabsTrigger>)}</TabsList>
        </Tabs>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map(img => (
          <Card key={img.id} className="shadow-soft overflow-hidden group cursor-pointer hover:shadow-glow transition-shadow">
            <div className="aspect-square bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 relative overflow-hidden">
              {img.url ? (
                <img src={img.url} alt={img.type} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0 opacity-30 mix-blend-screen" style={{
                  backgroundImage: "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.4), transparent 50%), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.25), transparent 60%)",
                }} />
              )}
              <div className="absolute top-2 left-2 text-[10px] font-mono text-white/90 bg-black/50 px-2 py-0.5 rounded">{img.category}</div>
              <Button size="icon" variant="secondary" className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <Download className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-3">
              <div className="font-medium text-sm">{img.type}</div>
              <div className="text-xs text-muted-foreground">{new Date(img.date).toLocaleDateString("fr-FR")}</div>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setPending([]); }}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Importer des images</DialogTitle>
            <DialogDescription>Ajouter des radios, photos ou scanners au dossier patient.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Catégorie</Label>
                <Select value={uploadCategory} onValueChange={setUploadCategory}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c !== "Tous").map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={uploadType} onValueChange={setUploadType}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Radio panoramique", "Photo intra-buccale", "CBCT", "Rétroalvéolaire", "Téléradiographie", "Autre"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
              className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted/30 transition-colors"
            >
              <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-medium">Cliquez ou glissez vos fichiers ici</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG, DICOM — plusieurs fichiers acceptés</p>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
            </div>

            {pending.length > 0 && (
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                {pending.map((p, i) => (
                  <div key={i} className="relative aspect-square rounded-md overflow-hidden border border-border">
                    <img src={p.preview} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPending(pending.filter((_, j) => j !== i))}
                      className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 hover:bg-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
            <Button onClick={handleSave}>Importer {pending.length > 0 && `(${pending.length})`}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

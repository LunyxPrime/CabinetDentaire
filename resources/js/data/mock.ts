// Mock data — données fictives à remplacer par l'API
export interface Patient {
  id: string;
  ref: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  medecin: string;
  pec: boolean;
  organisme?: string;
  numeroPec?: string;
  solde: number;
  statut: "Actif" | "Inactif" | "En cours";
  dateNaissance?: string;
  adresse?: string;
  sexe?: "M" | "F";
  observations?: string;
}

export const medecins = ["Dr. Amine Bensalem", "Dr. Sara Karim", "Dr. Yacine Belkacem", "Dr. Lina Mansouri"];
export const organismes = ["CNAS", "CASNOS", "Mutuelle Générale", "Assurance SAA", "Privé"];
export const actes = ["Détartrage", "Extraction", "Composite", "Couronne", "Implant", "Dévitalisation", "Bridge", "Prothèse", "Blanchiment", "Scellement"];

export const patients: Patient[] = [
  { id: "1", ref: "P-2025-001", nom: "Bencheikh", prenom: "Karim", telephone: "+213 555 12 34 56", email: "k.bencheikh@mail.dz", medecin: "Dr. Amine Bensalem", pec: true, organisme: "CNAS", numeroPec: "PEC-44521", solde: 0, statut: "Actif", dateNaissance: "1985-04-12", adresse: "12 Rue Didouche, Alger", sexe: "M" },
  { id: "2", ref: "P-2025-002", nom: "Hamidi", prenom: "Lina", telephone: "+213 661 23 45 67", email: "lina.h@mail.dz", medecin: "Dr. Sara Karim", pec: false, solde: 4500, statut: "En cours", dateNaissance: "1992-09-23", adresse: "Hydra, Alger", sexe: "F" },
  { id: "3", ref: "P-2025-003", nom: "Belkacem", prenom: "Mohamed", telephone: "+213 770 88 99 11", email: "m.belkacem@mail.dz", medecin: "Dr. Yacine Belkacem", pec: true, organisme: "CASNOS", numeroPec: "PEC-77812", solde: 1200, statut: "Actif", dateNaissance: "1978-01-05", sexe: "M" },
  { id: "4", ref: "P-2025-004", nom: "Saidi", prenom: "Amina", telephone: "+213 555 44 22 11", email: "a.saidi@mail.dz", medecin: "Dr. Amine Bensalem", pec: false, solde: 0, statut: "Actif", dateNaissance: "1995-07-19", sexe: "F" },
  { id: "5", ref: "P-2025-005", nom: "Tabet", prenom: "Yasmine", telephone: "+213 663 11 22 33", email: "y.tabet@mail.dz", medecin: "Dr. Lina Mansouri", pec: true, organisme: "Mutuelle Générale", numeroPec: "PEC-33145", solde: 8200, statut: "En cours", sexe: "F" },
  { id: "6", ref: "P-2025-006", nom: "Mokrani", prenom: "Sofiane", telephone: "+213 540 90 80 70", email: "s.mokrani@mail.dz", medecin: "Dr. Sara Karim", pec: false, solde: 0, statut: "Inactif", sexe: "M" },
  { id: "7", ref: "P-2025-007", nom: "Cherif", prenom: "Nadia", telephone: "+213 555 60 70 80", email: "n.cherif@mail.dz", medecin: "Dr. Amine Bensalem", pec: true, organisme: "CNAS", numeroPec: "PEC-55980", solde: 2300, statut: "Actif", sexe: "F" },
  { id: "8", ref: "P-2025-008", nom: "Hadj Ali", prenom: "Rachid", telephone: "+213 661 33 44 55", email: "r.hadjali@mail.dz", medecin: "Dr. Yacine Belkacem", pec: false, solde: 0, statut: "Actif", sexe: "M" },
];

export interface Soin {
  id: string;
  date: string;
  patientRef: string;
  patientNom: string;
  dent: string;
  acte: string;
  sousActe?: string;
  prochainActe?: string;
  prochainRdv?: string;
  medecin: string;
  remarque?: string;
  factureRef: string;
  statutPaiement: "Payé" | "Partiel" | "Impayé";
  montant: number;
}

export const soins: Soin[] = [
  { id: "s1", date: "2025-04-28", patientRef: "P-2025-001", patientNom: "Bencheikh Karim", dent: "16", acte: "Composite", sousActe: "Classe II", prochainActe: "Contrôle", prochainRdv: "2025-05-15", medecin: "Dr. Amine Bensalem", remarque: "RAS", factureRef: "F-2025-118", statutPaiement: "Payé", montant: 4500 },
  { id: "s2", date: "2025-04-29", patientRef: "P-2025-002", patientNom: "Hamidi Lina", dent: "26", acte: "Dévitalisation", prochainActe: "Couronne", prochainRdv: "2025-05-12", medecin: "Dr. Sara Karim", factureRef: "F-2025-119", statutPaiement: "Partiel", montant: 8000 },
  { id: "s3", date: "2025-04-30", patientRef: "P-2025-003", patientNom: "Belkacem Mohamed", dent: "11", acte: "Couronne", sousActe: "Céramique", prochainActe: "Pose", prochainRdv: "2025-05-20", medecin: "Dr. Yacine Belkacem", factureRef: "F-2025-120", statutPaiement: "Impayé", montant: 25000 },
  { id: "s4", date: "2025-05-01", patientRef: "P-2025-005", patientNom: "Tabet Yasmine", dent: "36", acte: "Extraction", prochainActe: "Implant", prochainRdv: "2025-06-01", medecin: "Dr. Lina Mansouri", factureRef: "F-2025-121", statutPaiement: "Payé", montant: 3500 },
  { id: "s5", date: "2025-05-02", patientRef: "P-2025-001", patientNom: "Bencheikh Karim", dent: "24", acte: "Détartrage", medecin: "Dr. Amine Bensalem", factureRef: "F-2025-122", statutPaiement: "Payé", montant: 2500 },
];

export interface OdfPatient {
  id: string;
  patientRef: string;
  nom: string;
  semestre: string;
  dateDebut: string;
  dateFin: string;
  montantTotal: number;
  montantPaye: number;
  solde: number;
  statut: "En cours" | "Terminé" | "Suspendu";
}

export const odfPatients: OdfPatient[] = [
  { id: "o1", patientRef: "P-2025-002", nom: "Hamidi Lina", semestre: "S1 2025", dateDebut: "2025-01-15", dateFin: "2025-07-15", montantTotal: 60000, montantPaye: 35000, solde: 25000, statut: "En cours" },
  { id: "o2", patientRef: "P-2025-005", nom: "Tabet Yasmine", semestre: "S2 2024", dateDebut: "2024-09-01", dateFin: "2025-03-01", montantTotal: 60000, montantPaye: 60000, solde: 0, statut: "Terminé" },
  { id: "o3", patientRef: "P-2025-007", nom: "Cherif Nadia", semestre: "S1 2025", dateDebut: "2025-02-01", dateFin: "2025-08-01", montantTotal: 75000, montantPaye: 30000, solde: 45000, statut: "En cours" },
];

export interface RendezVous {
  id: string;
  date: string;
  heure: string;
  patient: string;
  medecin: string;
  motif: string;
  observation?: string;
  statut: "Confirmé" | "En attente" | "Annulé" | "Terminé";
}

export const rendezVous: RendezVous[] = [
  { id: "r1", date: "2025-05-05", heure: "09:00", patient: "Bencheikh Karim", medecin: "Dr. Amine Bensalem", motif: "Contrôle composite", statut: "Confirmé" },
  { id: "r2", date: "2025-05-05", heure: "10:30", patient: "Hamidi Lina", medecin: "Dr. Sara Karim", motif: "Pose couronne", statut: "Confirmé" },
  { id: "r3", date: "2025-05-06", heure: "14:00", patient: "Belkacem Mohamed", medecin: "Dr. Yacine Belkacem", motif: "Détartrage", statut: "En attente" },
  { id: "r4", date: "2025-05-07", heure: "11:00", patient: "Tabet Yasmine", medecin: "Dr. Lina Mansouri", motif: "Suivi ODF", statut: "Confirmé" },
  { id: "r5", date: "2025-05-04", heure: "16:30", patient: "Saidi Amina", medecin: "Dr. Amine Bensalem", motif: "Consultation", statut: "Annulé" },
  { id: "r6", date: "2025-05-08", heure: "09:30", patient: "Cherif Nadia", medecin: "Dr. Amine Bensalem", motif: "Suivi ODF", statut: "Confirmé" },
];

export interface RegistreEntry {
  id: string;
  patientRef: string;
  nom: string;
  datePassage: string;
  acte: string;
  medecin: string;
  montantDu: number;
  montantPaye: number;
  reste: number;
  statut: "Payé" | "Partiel" | "Impayé";
}

export const registreEntries: RegistreEntry[] = [
  { id: "rg1", patientRef: "P-2025-001", nom: "Bencheikh Karim", datePassage: "2025-05-02", acte: "Détartrage", medecin: "Dr. Amine Bensalem", montantDu: 2500, montantPaye: 2500, reste: 0, statut: "Payé" },
  { id: "rg2", patientRef: "P-2025-002", nom: "Hamidi Lina", datePassage: "2025-05-03", acte: "Dévitalisation", medecin: "Dr. Sara Karim", montantDu: 8000, montantPaye: 4000, reste: 4000, statut: "Partiel" },
  { id: "rg3", patientRef: "P-2025-003", nom: "Belkacem Mohamed", datePassage: "2025-05-03", acte: "Couronne", medecin: "Dr. Yacine Belkacem", montantDu: 25000, montantPaye: 0, reste: 25000, statut: "Impayé" },
  { id: "rg4", patientRef: "P-2025-005", nom: "Tabet Yasmine", datePassage: "2025-05-04", acte: "Extraction", medecin: "Dr. Lina Mansouri", montantDu: 3500, montantPaye: 3500, reste: 0, statut: "Payé" },
  { id: "rg5", patientRef: "P-2025-007", nom: "Cherif Nadia", datePassage: "2025-05-04", acte: "Suivi ODF", medecin: "Dr. Amine Bensalem", montantDu: 12000, montantPaye: 12000, reste: 0, statut: "Payé" },
];

export const formatCurrency = (n: number) =>
  new Intl.NumberFormat("fr-DZ", { style: "currency", currency: "DZD", maximumFractionDigits: 0 }).format(n);

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });

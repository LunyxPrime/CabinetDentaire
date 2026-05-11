<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'stats' => [
                'patients_actifs' => 1248,
                'rdv_aujourdhui' => 18,
                'actes_mois' => 342,
                'encaissements' => 845000,
            ],
            'derniers_soins' => [
                [
                    'id' => 1,
                    'date' => '2024-05-01',
                    'patientNom' => 'Jean Dupont',
                    'acte' => 'Détartrage',
                    'medecin' => 'Dr. Martin',
                    'montant' => 85000,
                    'statutPaiement' => 'Payé',
                ],
                // ...
            ],
            'prochains_rdv' => [
                [
                    'id' => 1,
                    'date' => '2024-05-10',
                    'heure' => '09:00',
                    'patient' => 'Marie Claire',
                    'motif' => 'Consultation',
                    'statut' => 'Confirmé',
                ],
                // ...
            ],
        ]);
    }
}
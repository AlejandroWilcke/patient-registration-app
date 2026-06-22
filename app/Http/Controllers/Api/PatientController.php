<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePatientRequest;
use App\Jobs\SendPatientRegistrationNotifications;
use App\Models\Patient;
use Illuminate\Http\JsonResponse;

class PatientController extends Controller
{
    public function index(): JsonResponse
    {
        $patients = Patient::latest()->paginate(3);

        return response()->json($patients);
    }

    public function store(StorePatientRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $photoPath = $request->file('document_photo')->storePublicly('documents', [
            'disk' => 'public',
        ]);

        $patient = Patient::create([
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'country_code' => $validated['country_code'],
            'phone_number' => $validated['phone_number'],
            'document_photo_path' => $photoPath,
        ]);

        SendPatientRegistrationNotifications::dispatch($patient);

        return response()->json([
            'message' => 'Patient registered successfully.',
            'data' => $patient,
        ], 201);
    }
}
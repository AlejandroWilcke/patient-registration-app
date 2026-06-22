<?php

namespace App\Jobs;

use App\Mail\PatientRegisteredMail;
use App\Models\Patient;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class SendPatientRegistrationNotifications implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public Patient $patient
    ) {}

    public function handle(): void
    {
        $this->sendConfirmationEmail();
        // i've read in the challenge that SMS could be needed in the future, so it can be handled here
    }

    private function sendConfirmationEmail(): void
    {
        Mail::to($this->patient->email)
            ->send(new PatientRegisteredMail($this->patient));
    }
}
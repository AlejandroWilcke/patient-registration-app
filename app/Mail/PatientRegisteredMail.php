<?php

namespace App\Mail;

namespace App\Mail;

use App\Models\Patient;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class PatientRegisteredMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Patient $patient)
    {
    }

    public function build()
    {
        return $this
            ->subject('Patient registration confirmation')
            ->view('emails.patient-registered');
    }
}
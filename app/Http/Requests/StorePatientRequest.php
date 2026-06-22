<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePatientRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:40', 'regex:/^[\pL\s]+$/u'],
            'email' => [
                'required',
                'email',
                'ends_with:gmail.com',
                'unique:patients,email',
            ],
            'country_code' => ['required', 'regex:/^\+\d{1,4}$/'],
            'phone_number' => ['required', 'regex:/^\d{6,15}$/'],
            'document_photo' => ['required', 'file', 'image', 'mimes:jpg,jpeg', 'max:4096'],
        ];
    }
}
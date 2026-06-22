<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'country_code',
        'phone_number',
        'document_photo_path',
    ];

    protected $hidden = ['document_photo_path'];

    protected $appends = ['document_photo_url'];

    public function getDocumentPhotoUrlAttribute(): string
    {
        return asset('storage/' . $this->document_photo_path);
    }
}
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FormSubmission extends Model
{
    use HasFactory;

    // Table ka sahi naam yahan define karein
    protected $table = 'form_submissions';

    // Konse columns mein data bharna hai
    protected $fillable = ['full_name', 'email', 'message'];

    // Timestamps off karein agar aapne table banate waqt created_at nahi dala tha
    public $timestamps = false;
}
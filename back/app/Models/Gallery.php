<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    use HasFactory;

    // Ye line missing thi bhai! 
    // Iske bina Laravel data entry allow nahi karega.
    protected $fillable = [
        'title',
        'image_path',
        'category'
    ];
}
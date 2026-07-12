<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\FormSubmission;
use App\Mail\ContactMail;
// use Illuminate\Http\Request;
use App\Models\Video;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'message' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['status' => 'error', 'errors' => $validator->errors()], 422);
        }

        $details = [
            'name' => $request->name,
            'email' => $request->email,
            'message' => $request->message,
        ];

        try {
            Mail::to('kasimlashkar@gmail.com')->send(new ContactMail($details));

            return response()->json([
                'status' => 'success',
                'message' => 'Bhai, mail bhej diya gaya hai!'
            ], 200);
        } catch (\Exception $e) {
            // Ye line aapko batayegi ki SMTP mein kya error hai
            return response()->json([
                'status' => 'error',
                'message' => 'Mailer Error: ' . $e->getMessage()
            ], 500);
        }
    }
}
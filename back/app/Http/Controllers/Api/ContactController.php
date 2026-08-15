<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validation me company_name aur phone add kar diya
        $validator = Validator::make($request->all(), [
            'name'         => 'required|string|max:255',
            'email'        => 'required|email',
            'company_name' => 'nullable|string|max:255', // Ya required kar sakte hain agar zaroori ho
            'phone'        => 'required|string|max:20',  // Regex ya min validation bhi lagaya ja sakta hai
            'message'      => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error', 
                'errors' => $validator->errors()
            ], 422);
        }

        // 2. Mail data array me pass kar diya
        $details = [
            'name'         => $request->name,
            'email'        => $request->email,
            'company_name' => $request->company_name,
            'phone'        => $request->phone,
            'message'      => $request->message,
        ];

        try {
            Mail::to('info@arftoolingsolutions.com')->send(new ContactMail($details));

            return response()->json([
                'status'  => 'success',
                'message' => 'Bhai, mail bhej diya gaya hai!'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Mailer Error: ' . $e->getMessage()
            ], 500);
        }
    }
}
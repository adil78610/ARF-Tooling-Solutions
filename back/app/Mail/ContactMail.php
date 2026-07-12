<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public $details;

   public function __construct($details)
{
    $this->details = $details;
}

public function build()
{
    return $this->subject('New Inquiry')
                    // ->from($this->details['email'], $this->details['name'])
                    ->view('contact'); // resources/views/emails/contact.blade.php hona chahiye
}
}

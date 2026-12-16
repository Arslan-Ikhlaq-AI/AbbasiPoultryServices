<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactMessageRequest;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    public function store(StoreContactMessageRequest $request): RedirectResponse
    {
        if ($request->isSpam()) {
            return back();
        }

        $message = ContactMessage::create($request->validated());

        if ($to = config('site.contact_email')) {
            // The message is already saved, so a mail problem must not show the visitor an error.
            try {
                Mail::to($to)->send(new ContactMessageReceived($message));
            } catch (Throwable $e) {
                report($e);
            }
        }

        return back();
    }
}

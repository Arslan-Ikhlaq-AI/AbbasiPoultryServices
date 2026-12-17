<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactMessageRequest;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use App\Services\Office;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Throwable;

class ContactController extends Controller
{
    public function store(StoreContactMessageRequest $request, Office $office): RedirectResponse
    {
        if ($request->isSpam()) {
            return back();
        }

        // Kept here as well, so nothing is lost while the office's system cannot be reached.
        // Trying again with the same words does not save them twice.
        $message = ContactMessage::firstOrCreate($request->validated());

        if ($message->wasRecentlyCreated && $to = config('site.contact_email')) {
            // The message is already saved, so a mail problem must not show the visitor an error.
            try {
                Mail::to($to)->send(new ContactMessageReceived($message));
            } catch (Throwable $e) {
                report($e);
            }
        }

        try {
            $office->sendMessage($message);
        } catch (Throwable $e) {
            report($e);

            throw ValidationException::withMessages([
                'office' => 'We could not send your message just now. Please try again in a moment, or message us on WhatsApp.',
            ]);
        }

        return back();
    }
}

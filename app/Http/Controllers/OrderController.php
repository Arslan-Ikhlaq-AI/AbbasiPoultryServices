<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOrderRequest;
use App\Services\Office;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Throwable;

/** Sends the website's orders to the Abbasi management system, where the office checks them. */
class OrderController extends Controller
{
    public function store(StoreOrderRequest $request, Office $office): RedirectResponse
    {
        if ($request->isSpam()) {
            return back();
        }

        try {
            $number = $office->sendOrder($request->order());
        } catch (Throwable $e) {
            report($e);

            // Nothing typed is lost: the form keeps it, and sending twice makes one order.
            throw ValidationException::withMessages([
                'order' => 'We could not send your order just now. Please try again in a moment.',
            ]);
        }

        Inertia::flash('order', ['number' => $number]);

        return back();
    }
}

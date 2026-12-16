<?php

namespace App\Http\Requests;

use App\Models\ContactMessage;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContactMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'phone' => ['required', 'string', 'max:30', 'regex:/^\+?[0-9][0-9\s\-]{8,}$/'],
            'topic' => ['required', Rule::in(array_keys(ContactMessage::TOPICS))],
            'message' => ['required', 'string', 'max:2000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Enter your name.',
            'phone.required' => 'Enter a phone number so we can call you back.',
            'phone.regex' => 'Enter a full phone number, for example 0300 1234567.',
            'topic.*' => 'Choose what your message is about.',
            'message.required' => 'Write your message.',
        ];
    }

    /** People fill in every field they can see; only bots fill in the hidden "website" one. */
    public function isSpam(): bool
    {
        return $this->filled('website');
    }
}

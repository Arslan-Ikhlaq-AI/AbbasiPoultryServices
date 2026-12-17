<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreOrderRequest extends FormRequest
{
    private const BIRDS = ['broiler', 'breeder', 'layer'];

    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        // The day in Pakistan, where the customers are, not the server's own.
        $today = Carbon::today('Asia/Karachi');

        return [
            'broiler' => ['nullable', 'numeric', 'min:0', 'max:100000'],
            'broiler_unit' => ['required', Rule::in(['maund', 'kg'])],
            'breeder' => ['nullable', 'numeric', 'min:0', 'max:100000'],
            'layer' => ['nullable', 'integer', 'min:0', 'max:100000'],
            'delivery_date' => [
                'required',
                'date_format:Y-m-d',
                'after_or_equal:'.$today->toDateString(),
                'before_or_equal:'.$today->addDays(90)->toDateString(),
            ],
            'phone' => ['required', 'string', 'max:30', 'regex:/^\+?[0-9][0-9\s\-]{8,}$/'],
        ];
    }

    /** @return list<callable(Validator): void> */
    public function after(): array
    {
        return [function (Validator $validator): void {
            $amounts = array_map(fn (string $bird) => (float) $this->input($bird), self::BIRDS);

            if (! $validator->errors()->hasAny(self::BIRDS) && max($amounts) <= 0) {
                $validator->errors()->add('items', 'Enter how much you need of at least one bird.');
            }
        }];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'broiler.*' => 'Enter the amount of broiler as a number.',
            'breeder.*' => 'Enter the amount of breeder as a number.',
            'layer.*' => 'Enter the number of layers as a whole number.',
            'delivery_date.*' => 'Choose a delivery day from today up to 90 days ahead.',
            'phone.required' => 'Enter your phone number so we can confirm the order.',
            'phone.*' => 'Enter a full phone number, for example 0300 1234567.',
        ];
    }

    /**
     * The order in the shape the management system's API reads.
     *
     * @return array{phone: string, delivery_date: string, items: list<array{poultry_type: string, quantity: float, unit: string}>}
     */
    public function order(): array
    {
        $data = $this->validated();
        $units = ['broiler' => $data['broiler_unit'], 'breeder' => 'kg', 'layer' => 'piece'];
        $items = [];

        foreach (self::BIRDS as $bird) {
            if ((float) ($data[$bird] ?? 0) > 0) {
                $items[] = ['poultry_type' => $bird, 'quantity' => (float) $data[$bird], 'unit' => $units[$bird]];
            }
        }

        return ['phone' => $data['phone'], 'delivery_date' => $data['delivery_date'], 'items' => $items];
    }

    /** People fill in every field they can see; only bots fill in the hidden "website" one. */
    public function isSpam(): bool
    {
        return $this->filled('website');
    }
}

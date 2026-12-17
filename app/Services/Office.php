<?php

namespace App\Services;

use App\Models\ContactMessage;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;

/** The Abbasi management system, where the office works with what visitors send from this website. */
class Office
{
    /**
     * @param  array{phone: string, delivery_date: string, items: list<array<string, mixed>>}  $order
     * @return string|null the order's number, like "#31"
     */
    public function sendOrder(array $order): ?string
    {
        return $this->send('orders', $order)['number'] ?? null;
    }

    public function sendMessage(ContactMessage $message): void
    {
        $this->send('contact-requests', $message->only(['name', 'phone', 'topic', 'message']));
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     *
     * @throws ConnectionException|RequestException
     */
    private function send(string $path, array $data): array
    {
        return (array) Http::baseUrl((string) config('services.office.url'))
            ->withToken((string) config('services.office.key'))
            ->acceptJson()
            ->connectTimeout(5)
            ->timeout(15)
            ->post('/api/v1/website/'.$path, $data)
            ->throw()
            ->json('data');
    }
}

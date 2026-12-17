<?php

namespace Tests\Feature;

use Illuminate\Http\Client\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

/** The order form, which passes orders on to the management system. */
class OrderTest extends TestCase
{
    private const API = 'https://office.test/api/v1/website/orders';

    protected function setUp(): void
    {
        parent::setUp();

        config(['services.office' => ['url' => 'https://office.test', 'key' => 'website-key']]);
        Http::preventStrayRequests();
    }

    /**
     * @param  array<string, mixed>  $change
     * @return array<string, mixed>
     */
    private function order(array $change = []): array
    {
        return [
            'broiler' => '5',
            'broiler_unit' => 'maund',
            'breeder' => '',
            'layer' => '30',
            'delivery_date' => Carbon::today('Asia/Karachi')->addDays(3)->toDateString(),
            'phone' => '0300 1234567',
            ...$change,
        ];
    }

    public function test_an_order_reaches_the_management_system(): void
    {
        Http::fake([self::API => Http::response(['data' => ['id' => 31, 'number' => '#31']], 201)]);

        $this->from(route('home'))
            ->post(route('order.store'), $this->order())
            ->assertRedirect(route('home'))
            ->assertSessionHasNoErrors()
            ->assertInertiaFlash('order.number', '#31');

        Http::assertSent(fn (Request $request) => $request->url() === self::API
            && $request->hasHeader('Authorization', 'Bearer website-key')
            && $request->data() == [
                'phone' => '0300 1234567',
                'delivery_date' => $this->order()['delivery_date'],
                'items' => [
                    ['poultry_type' => 'broiler', 'quantity' => 5, 'unit' => 'maund'],
                    ['poultry_type' => 'layer', 'quantity' => 30, 'unit' => 'piece'],
                ],
            ]);
    }

    public function test_the_customer_is_told_when_the_order_could_not_be_sent(): void
    {
        Http::fake([self::API => Http::response(status: 500)]);
        $this->post(route('order.store'), $this->order())->assertSessionHasErrors('order');

        Http::fake([self::API => Http::failedConnection()]);
        $this->post(route('order.store'), $this->order())->assertSessionHasErrors('order');
    }

    /** @return array<string, array{array<string, mixed>, string}> */
    public static function mistakes(): array
    {
        return [
            'nothing ordered' => [['broiler' => '', 'layer' => '0'], 'items'],
            'not a number' => [['broiler' => 'five'], 'broiler'],
            'half a bird' => [['layer' => '1.5'], 'layer'],
            'a day that has passed' => [['delivery_date' => '2020-01-01'], 'delivery_date'],
            'no day' => [['delivery_date' => ''], 'delivery_date'],
            'no phone number' => [['phone' => ''], 'phone'],
            'half a phone number' => [['phone' => '123'], 'phone'],
        ];
    }

    /** @param  array<string, mixed>  $change */
    #[DataProvider('mistakes')]
    public function test_a_mistake_is_shown_and_nothing_is_sent(array $change, string $field): void
    {
        Http::fake();

        $this->post(route('order.store'), $this->order($change))->assertSessionHasErrors($field);

        Http::assertNothingSent();
    }

    public function test_spam_is_ignored(): void
    {
        Http::fake();

        $this->post(route('order.store'), $this->order(['website' => 'https://spam.test']))->assertRedirect();

        Http::assertNothingSent();
    }
}

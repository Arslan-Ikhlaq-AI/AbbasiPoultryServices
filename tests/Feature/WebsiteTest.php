<?php

namespace Tests\Feature;

use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Factory;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class WebsiteTest extends TestCase
{
    use RefreshDatabase;

    private const API = 'https://office.test/api/v1/website/contact-requests';

    private const MESSAGE = [
        'name' => 'Test Customer',
        'phone' => '0300 1234567',
        'topic' => 'wholesale',
        'message' => 'What is the broiler rate today?',
    ];

    protected function setUp(): void
    {
        parent::setUp();

        config(['services.office' => ['url' => 'https://office.test', 'key' => 'website-key']]);
        Http::fake([self::API => Http::response(['data' => ['id' => 12]], 201)]);
    }

    /** @return array<string, array{string}> */
    public static function pages(): array
    {
        return [
            'home' => ['home'],
            'services' => ['services'],
            'shops' => ['shops'],
            'about' => ['about'],
            'contact' => ['contact'],
        ];
    }

    #[DataProvider('pages')]
    public function test_every_page_opens_without_logging_in(string $page): void
    {
        $this->get(route($page))
            ->assertOk()
            ->assertInertia(fn ($inertia) => $inertia->component('site/'.$page));
    }

    public function test_a_shop_opens_on_its_own_page(): void
    {
        $this->get(route('shops.show', 'abbasi-chicken-shop'))
            ->assertOk()
            ->assertInertia(fn ($inertia) => $inertia
                ->component('site/shop')
                ->where('slug', 'abbasi-chicken-shop'));

        $this->get('/shops/no-such-shop')->assertNotFound();
    }

    public function test_sample_content_is_left_out_on_the_live_site(): void
    {
        config(['site.show_samples' => false]);

        $this->get(route('home'))->assertInertia(fn ($inertia) => $inertia->where('showSamples', false));
    }

    public function test_a_contact_message_is_saved_and_emailed(): void
    {
        Mail::fake();
        config(['site.contact_email' => 'office@example.com']);

        $this->from(route('contact'))
            ->post(route('contact.store'), self::MESSAGE)
            ->assertRedirect(route('contact'))
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('contact_messages', self::MESSAGE);
        Mail::assertSent(ContactMessageReceived::class, fn ($mail) => $mail->hasTo('office@example.com'));
    }

    public function test_a_contact_message_reaches_the_management_system(): void
    {
        $this->post(route('contact.store'), self::MESSAGE)->assertSessionHasNoErrors();

        Http::assertSent(fn (Request $request) => $request->url() === self::API
            && $request->hasHeader('Authorization', 'Bearer website-key')
            && $request->data() === self::MESSAGE);
    }

    public function test_a_message_that_could_not_be_sent_is_kept_and_the_visitor_is_told(): void
    {
        Http::swap(new Factory);
        Http::fake([self::API => Http::failedConnection()]);

        $this->post(route('contact.store'), self::MESSAGE)->assertSessionHasErrors('office');
        $this->post(route('contact.store'), self::MESSAGE)->assertSessionHasErrors('office');

        $this->assertSame(1, ContactMessage::count());
    }

    public function test_a_contact_message_is_saved_when_no_email_is_set(): void
    {
        Mail::fake();
        config(['site.contact_email' => null]);

        $this->post(route('contact.store'), self::MESSAGE)->assertSessionHasNoErrors();

        $this->assertSame(1, ContactMessage::count());
        Mail::assertNothingSent();
    }

    public function test_a_contact_message_needs_every_field_and_a_real_phone_number(): void
    {
        $this->post(route('contact.store'), ['phone' => '123'])
            ->assertSessionHasErrors(['name', 'phone', 'topic', 'message']);

        $this->assertSame(0, ContactMessage::count());
        Http::assertNothingSent();
    }

    public function test_spam_is_ignored(): void
    {
        $this->post(route('contact.store'), [...self::MESSAGE, 'website' => 'https://spam.test'])->assertRedirect();

        $this->assertSame(0, ContactMessage::count());
        Http::assertNothingSent();
    }
}

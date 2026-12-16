<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string $phone
 * @property string $topic
 * @property string $message
 */
#[Fillable(['name', 'phone', 'topic', 'message'])]
class ContactMessage extends Model
{
    /** What a visitor can write to us about: value => label. */
    public const TOPICS = [
        'wholesale' => 'Wholesale services',
        'shop' => 'Our shops',
        'other' => 'Something else',
    ];

    public function topicLabel(): string
    {
        return self::TOPICS[$this->topic] ?? $this->topic;
    }
}

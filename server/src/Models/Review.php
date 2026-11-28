<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $table = 'reviews';

    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'name',
        'track',
        'rating',
        'description',
        'image_url',
        'video_url',
    ];

    protected $casts = [
        'rating' => 'float',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'userId' => $this->user_id,
            'authorEmail' => $this->user?->email ?? null,
            'name' => $this->name,
            'role' => 'Student',
            'course' => $this->track ?? 'Full-Stack Web Development',
            'track' => $this->track ?? 'Full-Stack Web Development',
            'rating' => (float) $this->rating,
            'comment' => $this->description,
            'description' => $this->description,
            'imageData' => $this->image_url,
            'videoUrl' => $this->video_url,
            'date' => substr((string) $this->created_at, 0, 10),
        ];
    }
}

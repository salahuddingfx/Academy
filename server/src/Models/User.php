<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    protected $table = 'users';

    public $timestamps = false;

    protected $fillable = [
        'name',
        'username',
        'email',
        'phone',
        'password_hash',
        'role',
        'is_active',
        'profile_image',
        'domains',
        'last_login_at',
    ];

    protected $hidden = [
        'password_hash',
    ];

    protected $casts = [
        'domains' => 'array',
        'is_active' => 'boolean',
    ];

    public function toPublicArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'username' => $this->username,
            'email' => $this->email,
            'phone' => $this->phone,
            'role' => $this->role ?? 'student',
            'isActive' => (bool) ($this->is_active ?? true),
            'profileImage' => $this->profile_image,
            'domains' => $this->domains ?? ['Frontend', 'Backend & APIs'],
            'joinDate' => $this->created_at,
        ];
    }

    public function submissions()
    {
        return $this->hasMany(Submission::class, 'user_id');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'user_id');
    }

    public function quizScores()
    {
        return $this->hasMany(QuizScore::class, 'user_id');
    }

    public function bookmarks()
    {
        return $this->hasMany(Bookmark::class, 'user_id');
    }

    public function notes()
    {
        return $this->hasMany(Note::class, 'user_id');
    }
}

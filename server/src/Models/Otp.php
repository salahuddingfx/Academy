<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Otp extends Model
{
    protected $table = 'otps';

    public $timestamps = false;

    protected $fillable = [
        'email',
        'code_hash',
        'type',
        'expires_at',
        'used',
    ];

    protected $hidden = [
        'code_hash',
    ];

    protected $casts = [
        'used' => 'boolean',
    ];
}

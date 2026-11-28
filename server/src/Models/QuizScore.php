<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuizScore extends Model
{
    protected $table = 'quiz_scores';

    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'domain',
        'correct',
        'total',
        'points',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}

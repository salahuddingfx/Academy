<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bookmark extends Model
{
    protected $table = 'bookmarks';

    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'task_key',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}

<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Submission extends Model
{
    protected $table = 'submissions';

    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'task_id',
        'class_number',
        'file_name',
        'file_size',
        'notes',
        'marks',
        'status',
        'feedback',
        'graded_by',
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
            'taskId' => $this->task_id,
            'classNumber' => $this->class_number,
            'studentName' => $this->user?->name ?? 'Student',
            'studentEmail' => $this->user?->email ?? '',
            'fileName' => $this->file_name,
            'fileSize' => $this->file_size,
            'notes' => $this->notes,
            'marks' => (int) $this->marks,
            'status' => $this->status,
            'feedback' => $this->feedback,
            'gradedBy' => $this->graded_by,
            'submissionDate' => $this->created_at,
        ];
    }
}

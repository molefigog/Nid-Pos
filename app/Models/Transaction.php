<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $fillable = [
        'id',
        'items',
        'invoice_number',
        'total',
        'change',
        'cash_paid',
        'payment_methods',
        'customer',
    ];
    protected $casts = [
        'items' => 'array',
        'payment_methods' => 'array',
    ];

    public function refunds()
    {
        return $this->hasMany(Refunds::class);
    }

    public static function exportListFields()
    {
        return (new static)->getFillable();
    }
}

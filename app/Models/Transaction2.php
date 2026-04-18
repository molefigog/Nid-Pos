<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction2 extends Model
{
    protected $fillable = [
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
}

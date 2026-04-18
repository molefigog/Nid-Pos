<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    protected $fillable = [
        'name',
        'address',
        'vat',
        'phone',
        'tel',
        'logo',
        'email',
        'acc',
        'acc_name',
        'branch_code',
        'branch_name',
        'bank',
        'merchants'
    ];

    protected $casts = [
    'merchants' => 'array',
    ];

}

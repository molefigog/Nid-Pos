<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\File;
use App\Http\Controllers\TransactionController;

Route::get('/transactions/export', [TransactionController::class, 'export']);
Route::get('/send-email', [TransactionController::class, 'exportAndSendEmail']);
// This must be last
Route::get('/{any}', function () {
    return File::get(public_path('index.html'));
})->where('any', '^(?!api).*$');

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Transaction;
use App\Models\Transaction2;

class SalesSyncController extends Controller
{
    public function store(Request $request)
    {
        $sales = $request->input('sales', []);

        foreach ($sales as $saleData) {
            unset($saleData['id']);
            Transaction::firstOrCreate(
                ['invoice_number' => $saleData['invoice_number']],
                $saleData
            );
        }

        return response()->json(['status' => 'success']);
    }
    public function nnelese(Request $request)
    {
        $sales = $request->input('sales', []);

        foreach ($sales as $saleData) {
            unset($saleData['id']);
            Transaction2::firstOrCreate(
                ['invoice_number' => $saleData['invoice_number']],
                $saleData
            );
        }

        return response()->json(['status' => 'success']);
    }
}

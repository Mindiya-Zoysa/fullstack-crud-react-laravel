<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

class ProductController extends Controller
{
    // READ (All)
    public function index() {
        return Product::all();
    }

    // CREATE
    public function store(Request $request) {
        $request->validate([
            'name' => 'required',
            'price' => 'required|numeric'
        ]);

        return Product::create([
            'name' => $request->name,
            'description' => $request->description ?? 'No description provided', // Add this default
            'price' => $request->price,
        ]);
    }

    // READ (Single)
    public function show(Product $product) {
        return $product;
    }

    // UPDATE
    public function update(Request $request, Product $product) {
        $product->update($request->all());
        return $product;
    }

    // DELETE
    public function destroy(Product $product) {
        $product->delete();
        return response()->json(['message' => 'Product deleted successfully']);
    }
}

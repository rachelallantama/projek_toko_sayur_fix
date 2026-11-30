<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TestimoniRequest extends FormRequest
{
    /** Pelanggan tidak perlu login. */
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_pelanggan' => 'required|string|max:100',
            'komentar'       => 'required|string|max:1000',
            'rating'         => 'required|integer|between:1,5',
        ];
    }
}

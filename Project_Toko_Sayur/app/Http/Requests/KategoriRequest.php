<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class KategoriRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isStaff();
    }

    public function rules(): array
    {
        return [
            'nama' => [
                'required', 'string', 'max:100',
                Rule::unique('kategoris', 'nama')->ignore($this->route('kategori')),
            ],
        ];
    }

    public function messages(): array
    {
        return ['nama.unique' => 'Kategori dengan nama ini sudah ada.'];
    }
}

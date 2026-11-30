<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SatuanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isStaff();
    }

    public function rules(): array
    {
        return [
            'nama' => [
                'required', 'string', 'max:50',
                Rule::unique('satuans', 'nama')->ignore($this->route('satuan')),
            ],
        ];
    }

    public function messages(): array
    {
        return ['nama.unique' => 'Satuan dengan nama ini sudah ada.'];
    }
}

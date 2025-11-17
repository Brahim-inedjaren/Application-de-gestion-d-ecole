<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StudentParentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
             'id' => $this->id,
            'firstname' => $this->firstname,
            'lastname' => $this->lastname,
            'date_of_birth' => $this->date_of_birth, // or ->format('Y-m-d') if you prefer
            'gender' => $this->gender,
            'blood_type' => $this->blood_type,
            'address' => $this->address,
            'phone' => $this->phone,
            'email' => $this->email,
            // 'password' => $this->password,
            // 'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}

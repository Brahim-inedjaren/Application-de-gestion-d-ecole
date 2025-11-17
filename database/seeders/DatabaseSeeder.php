<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;

use App\Models\Admin;
use App\Models\StudentParent;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
          
User::factory(10)->create();

        User::factory()->create([
            'name' => 'inedjaren',
            'email' => 'ibra@gmail.com',
            'password' => '123456789'
        ]);

       
Teacher::factory()->create([
    'firstname' => 'Admin',
    'lastname' => 'Admin',
    'date_of_birth' => fake()->date(),
    'address' => fake()->address(),
    'phone' => substr(fake()->phoneNumber(), 0, 10),
    'email' => 'teacher@teacher.teacher',
    'password' => Hash::make('123456789')
]);

Admin::factory()->create([
    'firstname' => 'Admin',
    'lastname' => 'Admin',
    'date_of_birth' => fake()->date(),
    'address' => fake()->address(),
    'phone' => substr(fake()->phoneNumber(), 0, 10),
    'email' => 'admin@admin.admin',
    'password' => Hash::make('123456789')
]);


    }
}

StudentParent::factory(100)->create();

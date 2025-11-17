<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\StudentParent>
 */
class StudentParentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
             'lastname'          => $this->faker->lastName(),
            'firstname'         => $this->faker->firstName(),
            'date_of_birth'     => $this->faker->dateTimeBetween('-60 years', '-18 years'),
            'last_login_date'   => $this->faker->optional()->dateTimeBetween('-1 year', 'now'),
            'gender'            => $this->faker->randomElement(['m', 'f']),
            'blood_type'        => $this->faker->optional()->randomElement(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']),
            'address'           => $this->faker->address(),
            'phone'             => $this->faker->unique()->numerify('##########'),
            'email'             => $this->faker->unique()->safeEmail(),
            'email_verified_at' => $this->faker->optional()->dateTimeBetween('-1 year', 'now'),
            'remember_token'    => Str::random(10),
        ];
    }
}

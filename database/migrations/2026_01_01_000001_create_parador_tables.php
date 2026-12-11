<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('role')->default('Super Admin');
            $table->timestamps();
        });

        Schema::create('company_profiles', function (Blueprint $table) {
            $table->id();
            $table->string('company_name');
            $table->string('brand_mark');
            $table->string('hero_tagline');
            $table->string('hero_title');
            $table->text('hero_description');
            $table->string('hero_image');
            $table->string('about_title');
            $table->text('about_description');
            $table->string('about_experience_years');
            $table->string('about_image');
            $table->text('vision');
            $table->text('mission');
            $table->text('address');
            $table->string('phone');
            $table->string('email');
            $table->string('operating_hours');
            $table->string('stat_hotels');
            $table->string('stat_meeting_rooms');
            $table->string('stat_max_pax');
            $table->string('stat_guests');
            $table->timestamps();
        });

        Schema::create('hotel_units', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('brand');
            $table->string('city');
            $table->string('short_description');
            $table->text('description');
            $table->string('address');
            $table->string('phone');
            $table->string('image');
            $table->timestamps();
        });

        Schema::create('service_packages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('hotel_unit_id')->constrained('hotel_units')->cascadeOnDelete();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category');
            $table->integer('capacity_pax');
            $table->bigInteger('price_start');
            $table->string('summary');
            $table->text('description');
            $table->text('facilities')->nullable();
            $table->string('image');
            $table->boolean('is_featured')->default(false);
            $table->timestamps();
        });

        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category');
            $table->string('author');
            $table->text('summary');
            $table->longText('content');
            $table->string('image');
            $table->date('published_at');
            $table->enum('status', ['published', 'draft'])->default('published');
            $table->timestamps();
        });

        Schema::create('galleries', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->foreignId('hotel_unit_id')->nullable()->constrained('hotel_units')->nullOnDelete();
            $table->string('caption');
            $table->string('image');
            $table->timestamps();
        });

        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->string('subject');
            $table->text('message');
            $table->enum('status', ['unread', 'read', 'replied'])->default('unread');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('galleries');
        Schema::dropIfExists('articles');
        Schema::dropIfExists('service_packages');
        Schema::dropIfExists('hotel_units');
        Schema::dropIfExists('company_profiles');
        Schema::dropIfExists('users');
    }
};

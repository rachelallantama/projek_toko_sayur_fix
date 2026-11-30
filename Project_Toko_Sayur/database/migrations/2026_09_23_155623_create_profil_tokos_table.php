<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('profil_tokos', function (Blueprint $table) {
            $table->id();
            $table->string('nama_toko', 150);
            $table->text('alamat');
            $table->string('jam_operasional', 100);
            $table->string('nomor_wa', 20);
            $table->text('deskripsi')->nullable();
            $table->string('logo')->nullable();
            $table->timestamps();
        });

        // Tabel singleton: hanya boleh ada satu baris (id = 1), sesuai Dokumen Rancangan.
        if (in_array(DB::getDriverName(), ['pgsql', 'mysql', 'mariadb'])) {
            DB::statement('ALTER TABLE profil_tokos ADD CONSTRAINT profil_tokos_hanya_satu_baris CHECK (id = 1)');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('profil_tokos');
    }
};

<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        // Halaman Inertia memakai @vite; di tes kita tidak perlu manifest hasil build.
        $this->withoutVite();
    }
}

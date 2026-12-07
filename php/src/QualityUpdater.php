<?php

declare(strict_types=1);

namespace GildedRose;

interface QualityUpdater
{
    public function update(Item $item): void;
}

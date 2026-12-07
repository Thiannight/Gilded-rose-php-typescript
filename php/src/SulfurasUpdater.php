<?php

declare(strict_types=1);

namespace GildedRose;

final class SulfurasUpdater extends ItemUpdater
{
    public function update(Item $item): void
    {
        // Legendary items keep both sellIn and quality untouched, even when expired.
    }
}

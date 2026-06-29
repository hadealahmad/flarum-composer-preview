<?php

/*
 * This file is part of hadi/flarum-composer-preview.
 */

use Flarum\Extend;

return [
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/assets/forum.js')
        ->css(__DIR__.'/less/forum.less'),
];

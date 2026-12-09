<?php
$accept = $_SERVER['HTTP_ACCEPT'] ?? '';
if (stripos($accept, 'text/markdown') !== false && file_exists(__DIR__ . '/index.md')) {
    header('Content-Type: text/markdown; charset=UTF-8');
    header('Vary: Accept');
    readfile(__DIR__ . '/index.md');
    exit;
}

header('Content-Type: text/html; charset=UTF-8');
header('Vary: Accept');
header('Link: </llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"', false);
readfile(__DIR__ . '/index.html');
exit;
